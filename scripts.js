// scripts.js – Tab switch logic for product.html
// Author: Copilot

document.addEventListener('DOMContentLoaded', function () {
  // Tab switching for product.html
  var tabs = document.querySelectorAll('.product-tabs .tab');
  var tabContents = document.querySelectorAll('.tab-content');

  // Helper: Show tab by name
  function showTab(tabName) {
    tabs.forEach(function (tab) {
      if (tab.dataset.tab === tabName) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
    tabContents.forEach(function (content) {
      if (content.id === tabName) {
        content.style.display = 'block';
      } else {
        content.style.display = 'none';
      }
    });
  }

  // Tab click event
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      showTab(tab.dataset.tab);
      // Update URL hash for deep linking
      history.replaceState(null, '', '?tab=' + tab.dataset.tab);
    });
  });

  // On load: check URL for tab param
  var params = new URLSearchParams(window.location.search);
  var initialTab = params.get('tab');
  if (initialTab && document.getElementById(initialTab)) {
    showTab(initialTab);
  } else {
    showTab('connection');
  }
});
