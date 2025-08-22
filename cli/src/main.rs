use std::{
    path:: {PathBuf, Path}
};
use clap::{Parser, ValueHint};
use color_eyre::{
    eyre::{eyre, WrapErr},
    Help,
    Report,
    Result,
};

#[derive(Parser, Debug)]
struct Opt {
    #[arg(name = "FILE", value_hint = ValueHint::FilePath)]
    file: Vec<PathBuf>,

    #[arg(short = 'm', long, group = "mod")]
    module: bool,

    #[arg(long, short = 'r', default_value_os_t = PathBuf::from("."), requires = "mod")]
    root: PathBuf,
}

//Executor
#[derive(Default)]
struct Executor {
    promise_jobs: RefCell<VecDeque<PromiseJob>>,
    async_jobs: RefCell<VecDeque<NativeAsyncJob>>,
}

impl JobExecutor for Executor {
    fn execute_job(self: Rc<Self>, job: Job, _ &mut Context) {
       match job {
         Job::PromiseJob(promise_job) => {
            self.promise_jobs.borrow_mut().push_back(promise_job);
         }
         Job::NativeAsyncJob(native_async_job) => {
            self.async_jobs.borrow_mut().push_back(native_async_job);
         }
         job => eprintln!("unsupported job type {job:?}"),
       }
    }

    fn run_jobs(self: Rc<Self>, context: &mut Context) -> JsResult<()> {
       loop {
         if(self.promise_jobs.borrow().is_empty() && self.async_jobs.borrow().is_empty()) {
            return Ok(());
         }

         let mut promise_jobs = std::mem::take(&mut self.promise_jobs.borrow_mut());
         for job in promise_jobs {
            if let Err(e) = job.call(context) {
                eprintln!("error executing promise job: {e:?}");
            }
         }

         let mut async_jobs = std::mem::take(&mut self.async_jobs.borrow_mut());
         for async_job in async_jobs {
            if let Err(e) = pollster::block_on(async_job.call(&RefCell::new(context))) {
                eprintln!("error executing async job: {e:?}");
            }

            let jobs = std::mem::take(&mut self.promise_jobs.borrow_mut());
            for job in jobs {
                if let Err(e) = job.call(context) {
                    eprintln!("error executing promise job: {e:?}");
                }
            }
         }
       }
    }
}

fn main() -> Result<(), Report> {
  color_eyre::config::HookBuilder::default()
  .display_location_section(false)
  .display_env_section(false)
  .install()?;


   let args = Opt::parse();
   // jsc 任务调度，处理异步任务/promise等。需要在多个地方共享
   let excuter = Rc::new(Executor::default());
   //es6 模块加载器，解析和加载import
   let loader = Rc::new(SimpleModuleLoader::new(&args.root)).map_err(|e| eyre!(e.to_string()))?;
   // 构建执行上下文
   let mut context = ContextBuilder::new().job_executor(excuter).module_loader(loader.clone()).build().map_err(|e| eyre!(e.to_string()))?;
   
   add_runtime(&mut context)?;

   let mut optimizer_options = OptimizerOptions::empty();
   optimizer_options.set(OptimizerOption::STATISTICS, args.optimizer_statistics);
   optimizer_options.set(OptimizerOption::OPTIMIZE_ALL, args.optimizer_all);
   context.set_optimizer_options(optimizer_options);

   if !args.file.is_empty() {
      execute_files(&args, &mut context, &loader)?;
      Ok(())
   }
   println!("No files to execute stdin not supported yet");
   Ok(())
}
