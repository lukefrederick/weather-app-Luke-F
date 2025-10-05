import yargs from 'yargs';
import chalk from 'chalk';
import weatherData from './weatherData.js'
// Because dependencies we don't need a path it'll find it from node_modules

// Taken from yargs documentation
// Gives us the ability to access this as the ability of argv
// To get the argument in command line put node app.js --city="CityName"
// This must be in quotes in case a city like "New York" has spaces in the city name
const argv = yargs(process.argv.slice(2)).string(['city']).parse();

// Testing that argv brings in the value underneath the name as city
// console.log(argv.city);

// At this point we're making a separate file called weatherData.js which contains an object that
// has keys so that we can look cities up using those keys

// Get the specific data for the city passed in
// Display formatted data.
// Make sure that we're handling nonexistent key/city in data

// Setup in a way that would separate things out so create a final function that 
// runs the program once the program starts = function run();

// Created after run() - uses chalk to format
function displayWeather(cityData) {
    let lineThick = chalk.bgBlue(' '.repeat(40));
    let lineThin = chalk.blue('-'.repeat(40));

    console.log('\n' + lineThick);
    console.log(lineThin);
    console.log(
            chalk.bold(`WEATHER REPORT FOR ${cityData.location.toUpperCase()}`)
    );
    console.log(lineThin);
    console.log(lineThick);

    console.log(lineThin);
    console.log(chalk.yellow(`Current Temperature: ${cityData.currentTemp} F`));
    console.log(chalk.yellow.italic.dim(`Feels Like: ${cityData.feelsLike} F`));
    console.log(chalk.green(`High/Low: ${cityData.highTemp} F / ${cityData.lowTemp} F`));

    console.log(chalk.cyan(`Conditions: ${cityData.conditions}`));
    console.log(chalk.magenta(`Humidity: ${cityData.humidity}`));
    console.log(chalk.red(`Wind: ${cityData.wind} MPH`));
    console.log(lineThin);
    console.log(lineThick + '\n');
}


// Everything happens in here
function run() {

    let city = argv.city;
    // This is the key that will be used to get the data from weatherData -
    // formatted so that it matches the data in weatherData.js
    let cityKey = city.toLowerCase().trim();

    let cityData = weatherData[cityKey];

    displayWeather(cityData);

}

run();