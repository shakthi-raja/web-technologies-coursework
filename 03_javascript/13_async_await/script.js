function func1(some) {
  document.getElementById("result").innerHTML = some;
}

function getPromise() {
  return new Promise((resolve, reject) => {
    let x = 0;
    if (x == 0) {
      resolve("Ok Correct --> from resolve");
    } else {
      reject("No Wrong --> from reject");
    }
  });
}

async function run() {
  try {
    let value = await getPromise();
    func1(value);
  } catch (error) {
    func1(error);
  }
}

run();
