function renderBooks(filter) {
  const booksWrapper = document.querySelector(`.books`);

  const books = getBooks();

  if (filter === `LOW_TO_HIGH`) {
    books.sort((a, b) => (a.salePrice || a.originalPrice)- (b.salePrice || b.originalPrice));
  } else if (filter === `HIGH_TO_LOW`) {
    books.sort((a, b) => (b.salePrice || b.originalPrice) - (a.salePrice || a.originalPrice));
  } else if (filter === `RATING`) {
    books.sort((a, b) => b.rating - a.rating);
  }

  const booksHtml = books
    .map((book) => {
      return `<div class="book">
      <figure class="book__img--wrapper">
      <img class="book__img" src="${book.url}" alt="" />
    </figure>
    <div class="book__title">"${book.title}"</div>
    <div class="book__ratings">
    ${ratingsHTML(book.rating)}
   </div>
   <div class="book__price">
   ${priceHTML(book.originalPrice, book.salePrice)}
   </div>
   </div>`;
    })
    .join("");

  booksWrapper.innerHTML = booksHtml;
  //booksWrapper.innerHTML = ;
}

function priceHTML(originalPrice, salePrice) {
  if (!salePrice) {
    return `$${originalPrice.toFixed(2)}`
  }
  else {
    return '<span class="book__price--normal">$${originalPrice.toFixed[2]}</span>$${salePrice.toFixed[2]'}
  }
  return 'there is a sale'
  console.log(originalPrice, salePrice);
}

function ratingHTML(rating) {
  let ratingHTML = "";
  for (let i = 0; i < Math.floor(rating); ++i) {
    ratingHTML += `<i class="fas fa-star"></i>\n`;
  }
  if (rating % 1 !== 0) {
    ratingHTML += `<i class="fas fa-star-half-alt"></i>\n`;
  }
  return ratingHTML;
}

function filterBooks(event) {
  renderBooks(event.target.value);
}

setTimeout(() => {
  renderBooks();
});

function getBooks() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
    {
      id: 1,
      title: "Crack The Coding Interview",
      url: "assets/crack the coding interview.png",
      originalPrice: 49.95,
      salePrice: 14.95,
      rating: 4.5,
    },
    {
      id: 2,
      title: "Atomic Habits",
      url: "assets/atomic habits.jpg",
      originalPrice: 39,
      salePrice: 30,
      rating: 5,
    },
    {
      id: 3,
      title: "Deep Work",
      url: "assets/deep work.jpeg",
      originalPrice: 29,
      salePrice: 12,
      rating: 4,
    },
    {
      id: 4,
      title: "The 10x Rule",
      url: "assets/book-1.jpeg",
      originalPrice: 40,
      salePrice: 20,
      rating: 4.5,
    },
    {
      id: 5,
      title: "Be Obsessed Or Be Average",
      url: "assets/book-2.jpeg",
      originalPrice: 39.95,
      salePrice: 29.95,
      rating: 4.5,
    },
    {
      id: 6,
      title: "Rich Dad Poor Dad",
      url: "assets/book-3.jpeg",
      originalPrice: 49.95,
      salePrice: 44.95,
      rating: 5,
    },
    {
      id: 7,
      title: "The 48 Laws Of Power",
      url: "assets/book-5.jpeg",
      originalPrice: 39.95,
      salePrice: 29.95,
      rating: 3.5,
    },
    {
      id: 8,
      title: "Mastery",
      url: "assets/book-8.jpeg",
      originalPrice: 40,
      salePrice: 30,
      rating: 5,
    },
    {
      id: 9,
      title: "Can't Hurt Me",
      url: "assets/david goggins.jpeg",
      originalPrice: 45,
      salePrice: 35,
      rating: 4.5,
    },
    {
      id: 10,
      title: "Your Next Five Moves",
      url: "assets/book-7.jpg",
      originalPrice: 49.95,
      salePrice: 39.95,
      rating: 5,
    },
    {
      id: 11,
      title: "The 5 Second Rule",
      url: "assets/book-6.jpeg",
      originalPrice: 39.95,
      salePrice: 30,
      rating: 2,
    },
  ])
}, 1000)
  })
}

function openMenu() {
  document.body.classList += " menu-open";
}

function closeMenu() {
  document.body.classList.remove("menu-open");
}
