// popupbox1 for signin

var signin = document.querySelector(".signin");
var popupbox1 = document.querySelector(".popup-box1");
var popupoverlay = document.querySelector(".popup-overlay");
signin.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox1.style.display = "block";
});
var closeicon1 = document.querySelector(".closeicon1");
closeicon1.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox1.style.display = "none";
});
popupoverlay.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox1.style.display = "none";
});
var errorMsg1 = document.getElementById("error-msg1");
var update1 = document.querySelector(".update1");
update1.addEventListener("click", function (event) {
  event.preventDefault();
  var email1 = document.getElementById("email1").value.trim();
  var password1 = document.getElementById("password1").value.trim();
  errorMsg1.style.display = "none";
  if (!email1 || !password1) {
    errorMsg1.style.display = "block";
    if (!email1 && !password1) {
      errorMsg1.textContent = "🅧 Please enter both email and password.";
    } else if (email1 && !password1) {
      errorMsg1.textContent = "🅧 Please enter password.";
    } else if (!email1 && password1) {
      errorMsg1.textContent = "🅧 Please enter email.";
    }
  }
});

// popupbox2 for signup
var signup = document.querySelector(".signup");
var popupbox2 = document.querySelector(".popup-box2");
signup.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox2.style.display = "block";
});
var closeicon2 = document.querySelector(".closeicon2");
closeicon2.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox2.style.display = "none";
});
popupoverlay.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox2.style.display = "none";
});
var errorMsg2 = document.getElementById("error-msg2");
var update2 = document.querySelector(".update2");
update2.addEventListener("click", function (event) {
  event.preventDefault();
  var email2 = document.getElementById("email2").value.trim();
  var password2 = document.getElementById("password2").value.trim();
  errorMsg2.style.display = "none";
  if (!email2 || !password2) {
    errorMsg2.style.display = "block";
    if (!email2 && !password2) {
      errorMsg2.textContent =
        "🅧 Please enter email address and create password.";
    } else if (email2 && !password2) {
      errorMsg2.textContent = "🅧 Please create password.";
    } else if (!email2 && password2) {
      errorMsg2.textContent = "🅧 Please enter email address.";
    }
  }
});

// popupbox 1 will show on the top of page only
var p32a = document.querySelector(".p32a");
p32a.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox1.style.display = "block";
  popupbox2.style.display = "none";
});
var closeicon1 = document.querySelector(".closeicon1");
closeicon1.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox1.style.display = "none";
});
popupoverlay.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox1.style.display = "none";
});
update1.addEventListener("click", function (event) {
  event.preventDefault();
  var email1 = document.getElementById("email1").value.trim();
  var password1 = document.getElementById("password1").value.trim();
  errorMsg1.style.display = "none";
  if (!email1 || !password1) {
    errorMsg1.style.display = "block";
    if (!email1 && !password1) {
      errorMsg1.textContent = "🅧 Please enter both email and password.";
    } else if (email1 && !password1) {
      errorMsg1.textContent = "🅧 Please enter password.";
    } else if (!email1 && password1) {
      errorMsg1.textContent = "🅧 Please enter email.";
    }
  }
});

// popupbox 2 will show on the top of page only
var p4 = document.querySelector(".p4");
p4.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox1.style.display = "none";
  popupbox2.style.display = "block";
});
var closeicon1 = document.querySelector(".closeicon1");
closeicon1.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox2.style.display = "none";
});
popupoverlay.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox2.style.display = "none";
});
update2.addEventListener("click", function (event) {
  event.preventDefault();
  var email2 = document.getElementById("email2").value.trim();
  var password2 = document.getElementById("password2").value.trim();
  errorMsg2.style.display = "none";
  if (!email2 || !password2) {
    errorMsg2.style.display = "block";
    if (!email2 && !password2) {
      errorMsg2.textContent =
        "🅧 Please enter email adress and create password.";
    } else if (email2 && !password2) {
      errorMsg2.textContent = "🅧 Please create password.";
    } else if (!email2 && password2) {
      errorMsg2.textContent = "🅧 Please enter email address.";
    }
  }
});

// sliding transition
// var buttons = document.querySelectorAll(".menu button");
// var slider = document.querySelector(".slider");
// var currentIndex = 0;
// var maxIndex = buttons.length - 1;
// function updateSlide(index) {
//   slider.style.transition = "transform 1s ease";
//   slider.style.transform = `translateX(${-index * 1200}px)`;
//   buttons.forEach((btn) => btn.classList.remove("active"));
//   buttons[index].classList.add("active");
//   currentIndex = index;
// }
// var autoSlide = setInterval(() => {
//   var nextIndex = currentIndex + 1 > maxIndex ? 0 : currentIndex + 1;
//   updateSlide(nextIndex);
// }, 7000);
// buttons.forEach((button) => {
//   button.addEventListener("click", () => {
//     clearInterval(autoSlide);
//     var index = Number(button.getAttribute("data-index"));
//     updateSlide(index);
//     autoSlide = setInterval(() => {
//       var nextIndex = currentIndex + 1 > maxIndex ? 0 : currentIndex + 1;
//       updateSlide(nextIndex);
//     }, 7000);
//   });
// });
// var slidebutton = document.getElementById("slidebutton");
// slidebutton.addEventListener("click", function () {
//   popupoverlay.style.display = "block";
//   popupbox2.style.display = "block";
//   window.scrollTo({
//     top: 0,
//     behavior: "smooth",
//   });
// });

var menubuttons = document.querySelectorAll(".menu button");
var slider = document.querySelector(".slider");
var currentIndex = 0;
var maxIndex = menubuttons.length - 1;

function updateSlide(index) {
  slider.style.transform = "translateX(" + -index * 1200 + "px)";
  slider.style.transition = "transform 1s ease";
  menubuttons.forEach(function (btn, i) {
    btn.classList.toggle("active", i === index);
  });
  currentIndex = index;
}
var autoSlide = setInterval(function () {
  var nextIndex = (currentIndex + 1) % (maxIndex + 1);
  updateSlide(nextIndex);
}, 7000);
menubuttons.forEach(function (button, i) {
  button.addEventListener("click", function () {
    clearInterval(autoSlide);
    updateSlide(i);
    autoSlide = setInterval(function () {
      var nextIndex = (currentIndex + 1) % (maxIndex + 1);
      updateSlide(nextIndex);
    }, 7000);
  });
});

// scroll transition 1
var box1 = document.getElementById("animatedBox1");
var lastScrollY1 = window.scrollY;
var observer1 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      var currentScrollY1 = window.scrollY;
      var scrollingDown1 = currentScrollY1 > lastScrollY1;
      lastScrollY1 = currentScrollY1;
      if (entry.isIntersecting && scrollingDown1) {
        box1.classList.remove("animate");
        void box1.offsetWidth;
        box1.classList.add("animate");
      }
    });
  },
  {
    threshold: 0.6,
  }
);
observer1.observe(box1);
// scroll transition 2
var box2 = document.getElementById("animatedBox2");
var lastScrollY2 = window.scrollY;
var observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      var currentScrollY2 = window.scrollY;
      var scrollingDown2 = currentScrollY2 > lastScrollY2;
      lastScrollY2 = currentScrollY2;
      if (entry.isIntersecting && scrollingDown2) {
        box2.classList.remove("animate");
        void box2.offsetWidth;
        box2.classList.add("animate");
      }
    });
  },
  {
    threshold: 0.6,
  }
);
observer2.observe(box2);

// popupbox 2 will show where you are...scrolling is not needed...
var getfree = document.getElementById("getfree");
var popupOverlay = document.querySelector(".popup-overlay");
var popupBox2 = document.querySelector(".popup-box2");
var closeIcon2 = document.querySelector(".closeicon2");
getfree.addEventListener("click", () => {
  popupOverlay.style.display = "block";
  popupBox2.style.display = "block";
  // Apply transform to shift position near button without using top/left
  popupOverlay.style.transform = "translateY(940%)";
  popupBox2.style.transform = "translate(0, 1000%)"; // adjust 1000% based on layout
});
closeIcon2.addEventListener("click", () => {
  popupOverlay.style.display = "none";
  popupBox2.style.display = "none";
  popupBox2.style.transform = "translate(-50%, -50%)"; // reset to default center
});

//paragraph will come when you click otherwise it is hidden
var buttons = document.querySelectorAll(".accordion-button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    var item = button.parentElement;
    var content = item.querySelector(".accordion-content");
    var isOpen = item.classList.contains("active");
    // Close all
    document.querySelectorAll(".accordion-item").forEach((i) => {
      i.classList.remove("active");
      i.querySelector(".accordion-content").style.maxHeight = null;
    });
    // Open if not already open
    if (!isOpen) {
      item.classList.add("active");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});
