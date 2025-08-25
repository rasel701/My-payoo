const historyArray = [];
const mobileNumber = 12345678910;
const pinNumber = 1234;
document.getElementById("addMoney-btn").addEventListener("click", (e) => {
  e.preventDefault();
  console.log("add money");
  const bank = document.querySelector("#bank").value;
  const accountNumber = parseInt(
    document.querySelector("#account-number").value
  );

  let addAmount = document.querySelector("#add-amount").value;
  const convertedAddAmount = parseInt(addAmount);
  const addPin = parseInt(document.querySelector("#add-pin").value);

  if (bank === "Select Bank") {
    alert("please bank provide bank name");
    return;
  }
  if (accountNumber !== mobileNumber || accountNumber === "") {
    alert("please valid phone number");
    return;
  }
  if (convertedAddAmount <= 0) {
    alert("Invalid amount");
    return;
  }

  let result = chackAmountValidation(addAmount);
  console.log(result);

  if (!result) {
    alert("please enter the value amount number");
    return;
  }

  if (addPin !== pinNumber) {
    alert("please provide valid pin number");
    return;
  }

  let availableBlance = parseInt(
    document.querySelector("#available-blance").innerHTML
  );
  document.querySelector("#available-blance").innerHTML = availableBlance +=
    convertedAddAmount;

  alert("Amount add successfully");
});

function chackAmountValidation(addAmount) {
  let numberArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  let x = addAmount.split("");
  let result;
  x.forEach((element) => {
    if (numberArray.includes(parseInt(element))) {
      result = true;
    } else {
      result = false;
    }
  });

  return result;
}

//cashout fetcher -------------------------;

document.querySelector("#withdraw-btn").addEventListener("click", (e) => {
  e.preventDefault();
  const amount = document.querySelector("#withdrawAmount").value;
  const convertAmount = parseInt(amount);
  let availableBlance = parseInt(
    document.querySelector("#available-blance").innerHTML
  );

  const withdrawPin = parseInt(document.querySelector("#withdraw-pin").value);

  const withdrawNumber = document.querySelector("#withdrawNumber").value;
  if (withdrawNumber.length !== 11) {
    alert("please enter a valid mobile number");
    return;
  }

  if (withdrawPin !== pinNumber) {
    alert("plase enter a valid pin number");
    return;
  }

  if (availableBlance < convertAmount || convertAmount <= 0) {
    alert("Invalid amount");
    return;
  }

  let result = chackAmountValidation(amount);

  if (!result) {
    alert("please enter the value amount number");
    return;
  }

  document.querySelector("#available-blance").innerHTML = availableBlance -=
    convertAmount;
  alert("cash out successfully");
});

// Transfer Money -----------------------------;

document.querySelector("#transferSendBtn").addEventListener("click", (e) => {
  e.preventDefault();
  const transferUserNumber = document.querySelector(
    "#transferUserNumber"
  ).value;
  const transferMoneyAmount = document.querySelector(
    "#transferMoneyAmount"
  ).value;
  const transferMoneyPin = parseInt(
    document.querySelector("#transferMoneyPin").value
  );
  let availableBlance = parseInt(
    document.querySelector("#available-blance").innerHTML
  );

  if (transferUserNumber.length !== 11) {
    alert("please enter a value number");
    return;
  }

  if (
    availableBlance < parseInt(transferMoneyAmount) ||
    parseInt(transferMoneyAmount) <= 0
  ) {
    alert("Invalid amount");
    return;
  }
  if (transferMoneyPin !== pinNumber) {
    alert("enter the valid pin number");
    return;
  }

  let result = chackAmountValidation(transferMoneyAmount);
  if (!result) {
    alert("please enter the value amount number");
    return;
  }

  document.querySelector("#available-blance").innerHTML = availableBlance -=
    parseInt(transferMoneyAmount);
  alert("successfully transfer with money");
});

//pay bill ----------------------------------;

document.querySelector("#pay-btn").addEventListener("click", (e) => {
  e.preventDefault();
  const payBill = document.querySelector("#pay-bill").value;
  const payNumber = document.querySelector("#pay-number").value;
  const payAmount = document.querySelector("#pay-amount").value;
  const payPin = document.querySelector("#pay-pin").value;
  let availableBlance = parseInt(
    document.querySelector("#available-blance").innerHTML
  );

  if (payBill === "Select") {
    alert("plese select pay value");
    return;
  }
  if (payNumber.length !== 11) {
    alert("please enter a value number");
    return;
  }
  if (parseInt(payPin) !== pinNumber) {
    alert("enter the valid pin number");
    return;
  }

  if (availableBlance < parseInt(payAmount) || parseInt(payAmount) <= 0) {
    alert("Invalid amount");
    return;
  }

  let result = chackAmountValidation(payAmount);

  if (!result) {
    alert("please enter the value amount number");
    return;
  }

  document.querySelector("#available-blance").innerHTML = availableBlance -=
    parseInt(payAmount);

  historyArray.unshift({
    payBill,
    payAmount,
    time: new Date(),
  });
});

// togger for all page

const allFormSections = document.querySelectorAll(".all-form-sections");
console.log(allFormSections);
const addMoneyDiv = document.querySelector("#addMoneyDiv");
const cashOutDiv = document.querySelector("#cashOutDiv");
const TransferMoneyDiv = document.querySelector("#TransferMoneyDiv");
const getBonusDiv = document.querySelector("#getBonusDiv");
const payBillDiv = document.querySelector("#payBillDiv");
const TransactionHistoryDiv = document.querySelector("#TransactionHistoryDiv");

allPage.addEventListener("click", (e) => {
  let divBtn = document.querySelectorAll(".form-btn");
  for (const element of divBtn) {
    element.classList.remove("border-3", "border-[#0874f2]", "bg-[#0874f20d]");
    element.classList.add("border-1", "border-gray-400");
  }

  if (e.target.closest("#cashOut")) {
    const div = e.target.closest("#cashOut");
    div.classList.remove("border-1", "border-gray-400");
    div.classList.add("border-3", "border-[#0874f2]", "bg-[#0874f20d]");

    for (const element of allFormSections) {
      element.style.display = "none";
    }
    cashOutDiv.style.display = "block";
  }
  if (e.target.closest("#addMoney")) {
    const div = e.target.closest("#addMoney");
    div.classList.remove("border-1", "border-gray-400");
    div.classList.add("border-3", "border-[#0874f2]", "bg-[#0874f20d]");
    for (const element of allFormSections) {
      element.style.display = "none";
    }
    addMoneyDiv.style.display = "block";
  }

  if (e.target.closest("#transferMoney")) {
    const div = e.target.closest("#transferMoney");
    div.classList.remove("border-1", "border-gray-400");
    div.classList.add("border-3", "border-[#0874f2]", "bg-[#0874f20d]");
    for (const element of allFormSections) {
      element.style.display = "none";
    }
    TransferMoneyDiv.style.display = "block";
  }
  if (e.target.closest("#getBonus")) {
    const div = e.target.closest("#getBonus");
    div.classList.remove("border-1", "border-gray-400");
    div.classList.add("border-3", "border-[#0874f2]", "bg-[#0874f20d]");

    for (const element of allFormSections) {
      element.style.display = "none";
    }
    getBonusDiv.style.display = "block";
  }
  if (e.target.closest("#payBill")) {
    const div = e.target.closest("#payBill");
    div.classList.remove("border-1", "border-gray-400");
    div.classList.add("border-3", "border-[#0874f2]", "bg-[#0874f20d]");
    for (const element of allFormSections) {
      element.style.display = "none";
    }
    payBillDiv.style.display = "block";
  }
  if (e.target.closest("#transactionHistory")) {
    const div = e.target.closest("#transactionHistory");
    div.classList.remove("border-1", "border-gray-400");
    div.classList.add("border-3", "border-[#0874f2]", "bg-[#0874f20d]");
    for (const element of allFormSections) {
      element.style.display = "none";
    }
    TransactionHistoryDiv.style.display = "block";
    userHistoriFun(historyArray);
  }
});

function userHistoriFun(array) {
  const historyBox = document.querySelector("#historyBox");

  if (array.length === 0) {
    historyBox.innerHTML = `
    <h2>No History Available</h2>
    `;
    return;
  }
  historyBox.innerHTML = "";
  array.forEach((element) => {
    console.log(element.payBill);
    const newParentDiv = document.createElement("div");
    newParentDiv.style.backgroundColor = "white";
    newParentDiv.style.display = "flex";
    newParentDiv.style.justifyContent = "space-between";
    newParentDiv.style.alignItems = "center";
    newParentDiv.style.padding = "10px 25px";
    newParentDiv.style.borderRadius = "10px";
    newParentDiv.style.margin = "7px 0";
    newParentDiv.innerHTML = `
    <div class="flex gap-5 justify-center items-center">
    <div class=" bg-[#f4f5f7]  p-3 rounded-full">
    <img class=""  src="./assets/wallet1.png" alt=""></img>
    </div>
    <div>
    <h2 class="text-lg font-bold text-gray-400">${element.payBill}</h2>
    <p class="text-sm text-[#08080880] font-semibold">${element.time.toLocaleDateString()} ${element.time.toLocaleTimeString()}</p>
     
    </div>
    </div>
    <i class="fa-solid fa-ellipsis-vertical"></i>
   
   
   `;
    historyBox.append(newParentDiv);
  });
}
