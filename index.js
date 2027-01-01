import chalk from 'chalk';

const RAINBOW_PALETTE = [
  chalk.red,
  chalk.hex('#FFA500'),
  chalk.yellow,
  chalk.green,
  chalk.cyan,
  chalk.blue,
  chalk.magenta,
];

const colorize = (phrase, palette = RAINBOW_PALETTE) =>{
  if (typeof phrase !== 'string' || !phrase || !Array.isArray(palette) || !palette.length) 
    return phrase;

  return phrase
    .split(' ')
    .map((word, index) => {
      const paint = palette[index % palette.length];
      return paint(word);
    })
    .join(' ');
}

console.log(colorize('Richard Of York Gave Battle In Vain'));
console.log(colorize('Каждый охотник желает знать где сидит фазан'));
