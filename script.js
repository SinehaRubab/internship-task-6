// Read More Toggle
document.querySelectorAll(".read-more").forEach(button => {
  button.addEventListener("click", () => {
    const content = button.previousElementSibling;
    if (content.style.display === "none" || content.style.display === "") {
      content.style.display = "block";
      button.textContent = "Read Less";
    } else {
      content.style.display = "none";
      button.textContent = "Read More";
    }
  });
});

// Search Functionality
document.getElementById("search").addEventListener("keyup", function() {
  let filter = this.value.toLowerCase();
  document.querySelectorAll(".post").forEach(post => {
    let title = post.querySelector("h2").textContent.toLowerCase();
    post.style.display = title.includes(filter) ? "block" : "none";
  });
});
