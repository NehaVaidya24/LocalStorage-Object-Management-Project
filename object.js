//Object Work
function storeData() {
  //Access Name
  let getName = document.getElementById("name").value;

  //Access Age
  let getAge = document.getElementById("age").value;

  //Access City
  let getCity = document.getElementById("city").value;

  // Create Person object
  let person = {
    name: getName,
    age: getAge,
    city: getCity,
  };

  //Convert the object into JSON
  let newData = JSON.stringify(person);

  //Store JSON
  localStorage.setItem("jsonKey", newData);

  //Store person data
  localStorage.setItem("plainObject", person);

  //Access span
  let span = document.getElementById("parent");

  span.innerHTML = "Data Store Successfully";
  span.style.color = "white";
  span.style.fontSize = "16px";
  span.style.fontWeight = 600;
}

function retrieveData() {
  let fetchData = localStorage.getItem("jsonKey");

  //Convert string to JSON
  let convert = JSON.parse(fetchData);

  if (fetchData != null) {
    console.log(convert.name);
    console.log(convert.age);
    console.log(convert.city);

    //Access span
    let span = document.getElementById("parent");

    span.innerHTML = "Data retrieve Successfully";
    span.style.color = "white";
    span.style.fontSize = "16px";
    span.style.fontWeight = 600;
  } else {
    span.innerHTML = "Data not found";
    span.style.color = "red";
    span.style.fontSize = "16px";
    span.style.fontWeight = 600;
  }
}

function removeData() {
  //Access span
  let span = document.getElementById("parent");

  if (localStorage.getItem("jsonKey")) {
    localStorage.removeItem("jsonKey");
    span.innerHTML = "Data Removed Successfully";
    span.style.color = "white";
    span.style.fontSize = "16px";
    span.style.fontWeight = 600;
  } else {
    span.innerHTML = "Data not found";
    span.style.color = "red";
    span.style.fontSize = "16px";
    span.style.fontWeight = 600;
  }
}

function removeAll() {
  localStorage.clear();

  // Clear input fields (optional, for better UX)
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("city").value = "";

  // Show feedback
  let span = document.getElementById("parent");
  span.innerHTML = "All Data Cleared Successfully";
  span.style.color = "white";
  span.style.fontWeight = 600;
  span.style.fontSize = "16px";
}
