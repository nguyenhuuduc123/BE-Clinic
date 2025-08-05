import * as chalk from 'chalk';

export const LOGGER = {
  success: (message: string) => {
    console.log(chalk.green('✅ [SUCCESS] ' + message));
  },
  error: (message: string) => {
    console.log(chalk.red('❌ [ERROR] ' + message));
  },
  warn: (message: string) => {
    console.log(chalk.yellow('⚠️ [WARN] ' + message));
  },
  info: (message: string) => {
    console.log(chalk.cyan('ℹ️ [INFO] ' + message));
  },
  debug: (message: string) => {
    console.log(chalk.gray('🐞 [DEBUG] ' + message));
  },
};
