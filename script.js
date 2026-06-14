function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? 'PM' : 'AM';

  //convert 24-hour time to 12-hour time
   hours = hours % 12;
   hours = hours ? hours : 12;// The hour '0' should be '12'

  //Format numbers so they always have two digits (e.g., "05" instead of "5")
     hours = hours < 10 ? '0' + hours : hours;
     minutes = minutes < 10 ? '0' + minutes: minutes;
     seconds = seconds < 10 ? '0' + seconds: seconds;

     //combine them into a single string
     const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;

     //Inject the string into your html
     document.getElementById('clock'). textContent = timeString;

     //Run the function immediately once so the clock doesn't start at 00:00:00
     updateClock();
     // call updateClock every 1000ms(1 second)
     setInterval(updateClock, 1000);
}