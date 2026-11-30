// tifinagh/latin/english toggle
const toggleLanguageButton = document.getElementById("toggle-language");
const tif = document.getElementById("tif"); // tifinagh
const lat = document.getElementById("lat"); // latin
const en = document.getElementById("en");

// select all elements that need translation
const translatableElements = document.querySelectorAll("[data-translate]");

// Save original English text from HTML
const englishText = {};

translatableElements.forEach(function (element) {
  const key = element.dataset.translate;
  englishText[key] = element.innerHTML;
});

// translate content object
const translations = {};

// function to toggle language
