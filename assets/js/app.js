let cl = console.log

let moviesArr;
if(localStorage.getItem('moviesArr')){
  moviesArr = JSON.parse(localStorage.getItem('moviesArr'))
}else{
  moviesArr = []
}

function addmoviearrtolocalstorage(){
  localStorage.setItem('moviesArr', JSON.stringify(moviesArr))
}

const btnmoviemodeladd = document.getElementById('btnmoviemodeladd');
const backdrop = document.getElementById('backdrop');
const movimodel = document.getElementById('movimodel');
const cardcontainer = document.getElementById('cardcontainer');
const movieaddform = document.getElementById('movieaddform');
const closebtn = [...document.querySelectorAll('.closebtn')];

const movieName = document.getElementById('movieName');
const movieImg = document.getElementById('movieImg');
const movieDesciption = document.getElementById('movieDesciption');
const movieRating = document.getElementById('movieRating');
const btnaddmovie = document.getElementById('btnaddmovie');
const btnupdatemovie = document.getElementById('btnupdatemovie');


function onbtnmoviemodeladd(eve) {
  backdrop.classList.add('active');
  movimodel.classList.add('active');
}

function onclosebtnclick(eve) {
  backdrop.classList.remove('active');
  movimodel.classList.remove('active');
}

function createRating(rating) {
  if (rating >= 4) {
    return 'badge-success'
  } else if (rating < 4 && rating >= 3) {
    return 'badge-warning'
  } else {
    return 'badge-danger'
  }
}

function sweetalert(msg, icon) {
  Swal.fire({
    text: msg,
    icon: icon,
    timer: 3000
  });
}

//create and read...
function createcard(arr) {
  let result = '';

  arr.forEach((ele) => {
    result += `
              <div class="col-md-3 col-sm-6">
                <div class="card moviecard h-100" id = "${ele.movieId}">

                    <div class="card-header">
                        <div class="row">
                            <div class="col-md-10">
                                ${ele.movieName}
                            </div>
                            <div class="col-md-2">
                                <span class="badge ${createRating(ele.movieRating)}">${ele.movieRating}</span>
                            </div>
                        </div>
                    </div>

                    <div class="card-body p-0">
                        <figure>
                            <img src="${ele.movieImg}" alt=${ele.movieName}>
                            <figcaption>
                                ${ele.movieName}
                                <p>${ele.movieDesciption}</p>
                            </figcaption>
                        </figure>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button onclick = "onEdit(this)" type="button" class="btn btn-sm net-sec-btn">Edit</button>
                        <button onclick = "onRemove(this)" type="button" class="btn btn-sm net-pri-btn">Remove</button>
                    </div>

                </div>
            </div>
    `
  })
  cardcontainer.innerHTML = result;
}

function onmovieaddformsubmit(eve) {
  eve.preventDefault();
  let obj = {
    movieName: movieName.value,
    movieImg: movieImg.value,
    movieDesciption: movieDesciption.value,
    movieRating: movieRating.value,
    movieId: Date.now().toString()
  }

  movieaddform.reset();

  moviesArr.push(obj);
  addmoviearrtolocalstorage()

  let card = document.createElement('div');
  card.className = 'col-md-3 col-sm-6';
  card.innerHTML = `
                <div id = ${obj.movieId} class="card moviecard h-100">
                    <div class="card-header">
                        <div class="row">
                            <div class="col-md-10">
                                ${obj.movieName}
                            </div>
                            <div class="col-md-2">
                                <span class="badge ${createRating(obj.movieRating)}">${obj.movieRating}</span>
                            </div>
                        </div>
                    </div>

                    <div class="card-body p-0">
                        <figure>
                            <img src="${obj.movieImg}" alt="${obj.movieName}">
                            <figcaption>
                                <h4>${obj.movieName}</h4>
                                <p>${obj.movieDesciption}</p>
                            </figcaption>
                        </figure>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button onclick = "onEdit(this)" type="button" class="btn btn-sm net-sec-btn">Edit</button>
                        <button onclick = "onRemove(this)" type="button" class="btn btn-sm net-pri-btn">Remove</button>
                    </div>
                </div>
  `

  cardcontainer.append(card);

  onclosebtnclick()

  sweetalert(`The movie ${obj.movieName} is added successfully`, 'success')
}

//remove
function onRemove(eve) {
  let remove_id = eve.closest('.card').id;

  let getconfirm = confirm('Are you sure do you want to delete this moviee...')

  if (getconfirm) {
    let getindex = moviesArr.findIndex((ele) => ele.movieId === remove_id);
    let movie = moviesArr.splice(getindex, 1);
    addmoviearrtolocalstorage()

    eve.closest('.col-md-3').remove();

    sweetalert(`The movie ${movie[0].movieName} is remove successfully`, 'error')
  }
}

function onEdit(eve) {
  let edit_id = eve.closest('.card').id;
  localStorage.setItem('edit_id', edit_id)
  let edit_obj = moviesArr.find((ele) => ele.movieId === edit_id);

  movieName.value = edit_obj.movieName
  movieImg.value = edit_obj.movieImg
  movieDesciption.value = edit_obj.movieDesciption
  movieRating.value = edit_obj.movieRating

  btnaddmovie.classList.add('d-none');
  btnupdatemovie.classList.remove('d-none');

  onbtnmoviemodeladd()
}

function onbtnupdatemovie(eve){
  let update_id = localStorage.getItem('edit_id')
  let updated_obj = {
    movieName: movieName.value,
    movieImg: movieImg.value,
    movieDesciption: movieDesciption.value,
    movieRating: movieRating.value,
    movieId: update_id
  }

  let getindex = moviesArr.findIndex((ele) => ele.movieId === update_id);
  moviesArr[getindex] = updated_obj;
  addmoviearrtolocalstorage()

  let card = [...document.getElementById(update_id).children]
  card[0].innerHTML = `
                    <div class="card-header">
                        <div class="row">
                            <div class="col-md-10">
                                ${updated_obj.movieName}
                            </div>
                            <div class="col-md-2">
                                <span class="badge ${createRating(updated_obj.movieRating)}">${updated_obj.movieRating}</span>
                            </div>
                        </div>
                    </div>
  `
  card[1].innerHTML = `
                    <div class="card-body p-0">
                        <figure>
                            <img src="${updated_obj.movieImg}" alt="${updated_obj.movieName}">
                            <figcaption>
                                <h4>${updated_obj.movieName}</h4>
                                <p>${updated_obj.movieDesciption}</p>
                            </figcaption>
                        </figure>
                    </div>
  ` 
  onclosebtnclick();

  sweetalert(`The movie ${updated_obj.movieName} is updated successfully...`, 'success')
}


movieaddform.addEventListener('submit', onmovieaddformsubmit)
createcard(moviesArr)
btnupdatemovie.addEventListener('click', onbtnupdatemovie)
btnmoviemodeladd.addEventListener('click', onbtnmoviemodeladd)
closebtn.forEach((ele) => {
  ele.addEventListener('click', onclosebtnclick)
})