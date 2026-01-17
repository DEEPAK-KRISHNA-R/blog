function scrollToPosts() {
  document.getElementById('posts').scrollIntoView({ behavior: 'smooth' });
}

function readMore(postName) {
  alert(`You clicked Read More on "${postName}". Here you can open the full post!`);
}
