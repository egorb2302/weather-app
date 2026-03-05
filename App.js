const apiKey = '7c88ddb5414f42fdb23114218260303';

const inputVal = document.querySelector('.main-cont-main-input');
const submitBtn = document.querySelector('.main-cont-main-button');
const errorEl = document.querySelector('.error-log');

let infoBlock = document.querySelector('.info-cont');

submitBtn.addEventListener('click', () => {
    const firstChar = inputVal.value[0].toUpperCase()
    const otherChars = inputVal.value.slice(1).toLowerCase()
    let valueFromInputEl = firstChar + otherChars

    errorEl.textContent = ''

    infoBlock.style.display = 'none'

    document.body.style.cursor = 'wait';

    fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${valueFromInputEl}`)
        .then((response) => {
            console.log(response)   

            return response.json()
        })
        .then((json) => {
            console.log(json)

            const infoCityTitle = document.querySelector('.info-cont-show-title');
            infoCityTitle.textContent = valueFromInputEl;

            const degree = json.current.temp_c;
            const degreeEl = document.querySelector('.degree');
            degreeEl.textContent = degree.toString();

            const humidity = json.current.humidity;
            const humidityEl = document.querySelector('.humidity');
            humidityEl.textContent = humidity.toString() + '%';

            const windKPH = json.current.wind_kph;
            const windEl = document.querySelector('.wind-kph');
            windEl.textContent = windKPH.toString() + 'km/h';
 
            setTimeout(() => {
                infoBlock.style.display = 'flex';
                document.body.style.cursor = 'default';
            }, 2000)
        })
        .catch((error) => {
            console.log(error);

            infoBlock.style.display = 'none';
            document.body.style.cursor = 'default';
            errorEl.textContent = '*Error. Please, try to input your request again';
        })
})