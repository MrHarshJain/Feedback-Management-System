const API = "https://crudcrud.com/api/04a3329278a8443d9c291c44d3ab52d9/feedback";

let editId = null;

window.addEventListener("DOMContentLoaded", () => {
  axios
    .get(API)
    .then((response) => {
      response.data.forEach((feedback) => {
        displayFeedbackOnScreen(feedback);
      });

      updateRatingCount(response.data);
    })
    .catch((err) => console.log(err));
});

function handleFormSubmit(event) {
  event.preventDefault();

  const feedbackDetails = {
    name: event.target.name.value,
    rating: event.target.selectedRating.value,
  };

  if (editId) {
    axios
      .put(`${API}/${editId}`, feedbackDetails)
      .then(() => {
        location.reload();
      })
      .catch((err) => console.log(err));

    editId = null;
  } else {
    axios
      .post(API, feedbackDetails)
      .then((response) => {
        displayFeedbackOnScreen(response.data);
        loadRatingCount();
      })
      .catch((err) => console.log(err));
  }

  document.getElementById("name").value = "";
  document.getElementById("selectedRating").value = "1";
}

function displayFeedbackOnScreen(feedbackDetails) {
  const parentNode = document.getElementById("feedbackList");

  const childHTML = `
    <li id="${feedbackDetails._id}">
      ${feedbackDetails.name} - ${feedbackDetails.rating}
      
      <button onclick="deleteFeedback('${feedbackDetails._id}')">
        Delete
      </button>

      <button onclick="editFeedback(
        '${feedbackDetails._id}',
        '${feedbackDetails.name}',
        '${feedbackDetails.rating}'
      )">
        Edit
      </button>
    </li>
  `;

  parentNode.innerHTML += childHTML;
}

function deleteFeedback(id) {
  axios
    .delete(`${API}/${id}`)
    .then(() => {
      document.getElementById(id).remove();
      loadRatingCount();
    })
    .catch((err) => console.log(err));
}

function editFeedback(id, name, rating) {
  document.getElementById("name").value = name;
  document.getElementById("selectedRating").value = rating;

  document.getElementById(id).remove();

  editId = id;

  document.getElementById("submitButton").innerText =
    "Edit Rating";
}

function loadRatingCount() {
  axios
    .get(API)
    .then((response) => {
      updateRatingCount(response.data);
    })
    .catch((err) => console.log(err));
}

function updateRatingCount(feedbacks) {
  let count1 = 0;
  let count2 = 0;
  let count3 = 0;
  let count4 = 0;
  let count5 = 0;

  feedbacks.forEach((feedback) => {
    if (feedback.rating == 1) count1++;
    else if (feedback.rating == 2) count2++;
    else if (feedback.rating == 3) count3++;
    else if (feedback.rating == 4) count4++;
    else if (feedback.rating == 5) count5++;
  });

  document.getElementById("ratingCount").innerHTML = `
      <li>⭐ 1 : ${count1}</li>
      <li>⭐⭐ 2 : ${count2}</li>
      <li>⭐⭐⭐ 3 : ${count3}</li>
      <li>⭐⭐⭐⭐ 4 : ${count4}</li>
      <li>⭐⭐⭐⭐⭐ 5 : ${count5}</li>
  `;
}