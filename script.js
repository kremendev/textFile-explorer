// Write your JavaScript here.
let fileContents = '';

document.getElementById('readBtn').onclick = readFile;

async function readFile() {
   let file = document.getElementById('fileInput').files[0];

   if (!file) {
      document.getElementById('message').textContent = 'No file selected.';
      return;
   }

   fileContents = await file.text();

   document.getElementById('fileContents').textContent = fileContents;
   document.getElementById('message').textContent = '';

   if (!file.name.toLowerCase().endsWith('.txt')) {
      document.getElementById('message').textContent =
         'Please select a .txt file.';
      return;
   }

   try {
      fileContents = await file.text();
   } catch (error) {
      document.getElementById('message').textContent =
         'Unable to read the file';
      return;
   }

   document.getElementById('fileContents').textContent = fileContents;
   document.getElementById('message').textContent = '';
   resetResults();
   setControls(true);

   document.getElementById('statsBtn').onclick = showStatistics;
   function showStatistics() {
      let words = 0;
      let lines = 0;
      if (fileContents.trim() !== '') {
         words = fileContents.trim().split(/\s+/).length;
         lines = fileContents.split(/\r\n|\r|\n/).length;
      }
      document.getElementById('wordCount').textContent = `Word Count: ${words}`;
      document.getElementById('characterCount').textContent =
         fileContents.length;
      document.getElementById('lineCount').textContent = `Line Count: ${lines}`;
   }

   document.getElementById('searchBtn').onclick = searchText;
   function searchText() {
      let searchWords = document
         .getElementById('searchInput')
         .value.trim()
         .toLowerCase();
      if (searchWords === '') {
         document.getElementById('searchResult').textContent =
            'Please enter a word to search.';
         return;
      }
      let words = fileContents.toLowerCase().split(/[a-z0-9]+/);
      let count = 0;
      for (let word of words) {
         if (word === searchWords) {
            count++;
         }
      }
      document.getElementById('searchResult').textContent =
         searchWords + ' was found ' + count + ' times.';
   }

   function resetResults() {
      document.getElementById('wordCount').textContent = '0';
      document.getElementById('characterCount').textContent = '0';
      document.getElementById('lineCount').textContent = '0';
      document.getElementById('searchInput').value = '';
      document.getElementById('searchResult').textContent = '';
   }

   document.getElementById('clearBtn').onclick = clearAll;
   function clearAll() {
      fileContents = document.getElementById('fileInput').value = '';
      document.getElementById('fileContents').textContent = '';
      document.getElementById('message').textContent = '';
      resetResults();
      setControls(false);
   }

   function setControls(enabled) {
      document.getElementById('statsBtn').disabled = !enabled;
      document.getElementById('searchInput').disabled = !enabled;
      document.getElementById('searchBtn').disabled = !enabled;
      document.getElementById('clearBtn').disabled = !enabled;
   }
}
