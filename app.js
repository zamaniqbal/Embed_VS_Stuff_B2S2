console.log("Hello World");

// Creating some constants and variables to use later

const viz = document.getElementById("tableauViz");
let workbook;
let vizActiveSheet;
let dashboard;
let listSheets;

// Create a function which logs information about our viz

function logInfo() {
  workbook = viz.workbook;
  console.log(`The workbook name is ${workbook.name}`);

  let sheets = workbook.publishedSheetsInfo;
  sheets.forEach((bike) => {
    index = bike.index;
    console.log(`The sheet with index ${index} is ${bike.name}`);
  });

  // usually only wanna deal with active sheet so let's find that
  vizActiveSheet = workbook.activeSheet;
  console.log(`The active sheet is ${vizActiveSheet.name}`);

  // list all worksheets within out overview dashboard
  listSheets = vizActiveSheet.worksheets;
  listSheets.forEach((rat) => {
    console.log(`The worksheet with index ${rat.index} is ${rat.name}`);
  });
}

viz.addEventListener("firstinteractive", logInfo);

const onwButton = document.getElementById("onw");
const clearButton = document.getElementById("clear");
const undoButton = document.getElementById("undo");

function onwFunction() {
  console.log(onwButton.value);
  listSheets.forEach((sheet) => {
    sheet.applyFilterAsync("State", ["Oregon", "Washington"], "replace");
  });
}

function clearFunction() {
  console.log(clearButton.value);
  listSheets.forEach((sheet) => {
    sheet.clearFilterAsync("State");
  });
}

function undoFunction() {
  viz.undoAsync();
}

onwButton.addEventListener("click", onwFunction);
clearButton.addEventListener("click", clearFunction);
undoButton.addEventListener("click", undoFunction);
