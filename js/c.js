// DON: dat-tour và chatbot
class tourInfo {
    constructor() {
        this.id = null;
        //this.from = "";
        this.loc = "";
        this.length = "";
        this.numBooking = 0;
    }
    

    updateFromStorage() {
        if (sessionStorage.selectedTour)
        {
            let info = sessionStorage.getItem('selectedTour');
            info = JSON.parse(info);
            this.id = info.id;
            //this.from = info.from;
            this.loc = info.loc;
            this.length = info.length;
            this.numBooking = info.numBooking;
        } 
    }

    updateFromForm(formOrder) {
        for (let i in dbs)
        {
            if ((dbs[i].diaDiem == formOrder.loc) && (dbs[i].soNgay == formOrder.length)) //searched and matched database
            {
                this.id = dbs[i].id;
                this.loc = dbs[i].diaDiem;
                this.length = dbs[i].soNgay;
                this.numBooking = formOrder.numBooking;
            }
        }
    }

    display() {
        let infoStr = `<form action="" id="dat-tour-form">`;
        for (let i in Object.keys(this))
        {
            let field = "";
            switch (i)
            {
                case '1': 
                    field = "Địa điểm";
                    infoStr += `<div>${field}: </div>
                                <select name="danh-sach" id="dia-diem">`;
                    infoStr += populateListLoc(Object.values(this)[i]);
                    infoStr += `</select>`;
                    break;
                case '2': 
                    field = "Thời gian";
                    infoStr += `<div>${field}: </div>
                                <select name="danh-sach" id="thoi-gian">`;
                    infoStr += populateListLen(Object.values(this)[i]);
                    infoStr += `</select>`;                    
                    break;
                case '3': 
                    field = "Số người";
                    infoStr += `<div>${field}: </div>
                                <input id="so-nguoi" type="number" min="0" value=${Object.values(this)[i]} step="1">`;
                    break;
                default: 
                    field = "NA";
                    break;
            }
            //console.log(field+ " " +Object.values(this)[i]);
            // if ((i != 0) & (field != "NA"))
            // {

            //                 // <div>${Object.values(this)[i]}</div>`;                
            // }
        }
        infoStr += `</form>`;
        return infoStr;
    }

    fetchPrice() {
        let infoStr = new String;
        for (let i in dbs)
        {
            if (dbs[i].id == this.id)
            {
                let price = dinhDangTien(dbs[i].gia);
                let total = dinhDangTien(dbs[i].gia*this.numBooking);
                infoStr = `<div>Giá: </div>
                            <div>${price}</div>
                            <div>Số người: </div>
                            <div>${this.numBooking}</div>
                            <div>Tổng cộng: </div>
                            <div>${total}</div>`;
            }
        }
        return infoStr;
    }
};

const test = {
    id: "PQ01",
    loc: "Phú Quốc",
    //to: "Binh Thanh",
    length: "4N3Đ",
    numBooking: 100
};

sessionStorage.setItem('selectedTour', JSON.stringify(test));

function displayOrder()
{
    order.updateFromStorage();
    let display = order.display();
    console.log(display);

    let element = document.getElementById('thong-tin-tour');
    element.innerHTML += display;
};

function displayPrice()
{
    let displayPrice = order.fetchPrice();
    console.log(displayPrice);

    let element = document.getElementById('gia-tien');
    element.innerHTML = displayPrice;
};

function populateListLoc(defaultOption)
{
    let locStr = new String;
    for (let i in tours)
    {
        let option = dbs[i].diaDiem;
        //console.log(option);
        if (option == defaultOption)
        {
            locStr += `<option value="${option}" selected="true">${option}</option>`;
        }
        else
        {
            locStr += `<option value="${option}">${option}</option>`;
        }
    }
    return locStr;
}
function populateListLen(defaultOption)
{
    let lenStr = new String;
    for (let i in tours)
    {
        let option = dbs[i].soNgay;
        if (option == defaultOption)
        {
            lenStr += `<option value="${option}" selected="true">${option}</option>`;
        }
        else
        {
            lenStr += `<option value="${option}">${option}</option>`;
        }
    }
    return lenStr;
}

function moveSelected(x, numProperty)
{
    for (let i in tours)
    {
        for (let keyIndex in Object.keys(dbs[i]))
        {
            //console.log(keyIndex, numProperty, Object.values(dbs[i])[keyIndex]);
            if ((keyIndex == numProperty) && (Object.values(dbs[i])[keyIndex] == x))
            {
                if (numProperty == 2)
                {
                    otherProperty = numProperty + 1;
                    //console.log(Object.values(dbs[i])[otherProperty]);
                    newList = populateListLen(Object.values(dbs[i])[otherProperty]);
                    document.getElementById('thoi-gian').innerHTML = newList;
                } else if (numProperty == 3)
                {
                    otherProperty = numProperty - 1;
                    newList = populateListLoc(Object.values(dbs[i])[otherProperty]);
                    document.getElementById('dia-diem').innerHTML = newList;
                }
                console.log(newList);
                return Object.values(dbs[i])[otherProperty];
            }
        }
    }
};

function getFormLoc()
{
    let field1 = document.getElementById('dia-diem');
    let newLoc = Array.from(field1).find(value => value.selected).value;
    return newLoc;
};
function getFormLen()
{
    let field2 = document.getElementById('thoi-gian');
    let newLen = Array.from(field2).find(value => value.selected).value;
    return newLen;
}

function detectChangeLoc()
{
    let tourLocBooking = document.getElementById('dia-diem');
    let changeLoc = new Object();
    tourLocBooking.addEventListener('change', change => {
        changeLoc = change;

        let numBooking = document.getElementById('so-nguoi');

        let field = document.getElementById('dia-diem');
        let newLoc = Array.from(field).find(value => value.selected).value;
        let newLen = moveSelected(newLoc, 2);
        let newOrder = {
            id: null,
            loc: newLoc,
            length: newLen,
            numBooking: numBooking.value
        };
        order.updateFromForm(newOrder);
        displayPrice();
    });
    return changeLoc;
}

function detectChangeLen()
{
    let tourLenBooking = document.getElementById('thoi-gian');
    let changeLen = new Object();
    tourLenBooking.addEventListener('change', change => {
        changeLen = change;

        let numBooking = document.getElementById('so-nguoi');

        let field = document.getElementById('thoi-gian');
        let newLen = Array.from(field).find(value => value.selected).value;
        let newLoc = moveSelected(newLen, 3);
        let newOrder = {
            id: null,
            loc: newLoc,
            length: newLen,
            numBooking: numBooking.value
        };
        order.updateFromForm(newOrder);
        displayPrice();
    });
    return changeLen;
}

function detectChangeNum()
{
    let numBooking = document.getElementById('so-nguoi');
    let changeNum = new Object();

    let field1 = document.getElementById('dia-diem');
    let newLoc = Array.from(field1).find(value => value.selected).value;

    let field2 = document.getElementById('thoi-gian');
    let newLen = Array.from(field2).find(value => value.selected).value;

    numBooking.addEventListener('change', change => {
        changeNum = change;
        let newOrder = {
            id: null,
            loc: newLoc,
            length: newLen,
            numBooking: numBooking.value
        };
        order.updateFromForm(newOrder);
        displayPrice();;
    });
    return changeNum;
};

let dbs = tours;
let order = new tourInfo();
displayOrder();
displayPrice();

document.addEventListener('DOMContentLoaded', event => {
    event.preventDefault;
    let monitor = new Object();
    let booked = document.getElementById('dat-tour-button');
    booked.addEventListener('click', event => {
        monitor.booked = event;
    });

    monitor.loc = detectChangeLoc();
    monitor.len = detectChangeLen();
    monitor.num = detectChangeNum();
});