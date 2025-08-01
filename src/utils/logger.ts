import chalk from 'chalk';

export enum LogType {
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
  NONE = 'NONE'
}

const logColors: Record<LogType, (msg: unknown) => string> = {
  [LogType.INFO]: chalk.blueBright,
  [LogType.WARNING]: chalk.yellow,
  [LogType.ERROR]: chalk.redBright,
  [LogType.SUCCESS]: chalk.greenBright,
  [LogType.NONE]: chalk.white
};

export const log = (msg: unknown, type: LogType = LogType.INFO) => {
  console.log(logColors[type](msg));
};