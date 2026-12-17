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

<<<<<<< Updated upstream
    updateFromCard() 
=======
    updateFromCard(tourId) {
        for (let i in dbs)
        {
            if (dbs[i].id == tourId)
            {
                this.id = dbs[i].id;
                this.loc = dbs[i].diaDiem;
                this.length = dbs[i].soNgay;
                this.numBooking = 1;
            }
        }
    }
>>>>>>> Stashed changes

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
                            <div id="tong-cong"><span>${total}</span></div>`;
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
};
function getFormNum()
{
    return document.getElementById('so-nguoi').value;
};
function getTotal()
{
    return document.getElementById('tong-cong').innerText;
};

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

function displayAskDetail(tour)
{
    let infoStr = `<form action="" id="thong-tin-dat-tour">
                    <div>Tên: </div>
                    <input type="text" id="ten-dat-tour" placeholder="Tên bắt đầu bằng chữ in hoa">
                    <div>Số điện thoại: </div>
                    <input type="tel" id="dt-dat-tour" placeholder="Điện thoại chỉ gồm số">
                    <div class="container-button" id="container-button2">
                        <button id="dat-tour-button2" class="nut">Đặt tour</button>
                    </div>
                    </form>`;
    let tourStr = `<p> Bạn đang đặt tour đi ${tour.loc} trong ${tour.len} cho ${tour.num} 
                    người với giá siêu rẻ <span>${tour.total}</span></p>`;

    let element = document.getElementById('hoi-thong-tin');
    element.innerHTML += infoStr + tourStr;
};

function takeBooking()
{
    let bookedTour = new Object();
    bookedTour.loc = getFormLoc();
    bookedTour.len = getFormLen();
    bookedTour.num = getFormNum();
    bookedTour.total = getTotal();
    return bookedTour;
    //let field3 = document.getElementById('so-nguoi');
    //bookedTour. = Array.from(field2).find(value => value.selected).value;
};

function validate()
{
    let name = document.getElementById('ten-dat-tour').value;
    let tel = document.getElementById('dt-dat-tour').value;
    //console.log(name, tel);

    if ((!name) || (!tel))
    {
        console.log('User have to enter the fields');
        return;
    }
    
    for (let i in name)
    {
        let check = true;
        //console.log(name, name[i]);
        if (i == 0)
        {
            check = name[i] == name[i].toUpperCase();

        } else if (name[i-1] == " ")
        {
            check = name[i] == name[i].toUpperCase();
        }

        if (!check)
        {
            alert('Tên bắt đầu bằng chữ in hoa');
            return false;
        }        
    }

    let regName = /^[A-Za-z\s]+$/
    console.log(name);
    if (!regName.test(name))
    {
        alert('Tên chỉ gồm ký tự');
        return false;
    }    

    let regTel = /^[0-9]+$/
    console.log(tel);
    if (!regTel.test(tel))
    {
        alert('Điện thoại chỉ gồm số');
        return false;
    }

    return true;
};

function showCompleteBox()
{
    let completeStr = `<p>Bạn đã đặt tour thành công</p>`;
    let element = document.getElementById('hoi-thong-tin');
    console.log('Removing info box...');
    element.innerHTML = completeStr;
};

let dbs = tours;
let order = new tourInfo();
if (newOrder.id == null)
{
    order = newOrder;
}
displayOrder();
displayPrice();


document.addEventListener('DOMContentLoaded', e => {
    e.preventDefault;
    let monitor = new Object();
    let booked = document.getElementById('dat-tour-button');
    booked.addEventListener('click', c => {
        c.preventDefault();
        monitor.booked = c;
        let bookedTour = takeBooking();

        console.log("Removing content...");
        let div1 = document.getElementById('thong-tin-tour')
        div1.innerHTML = ``;
        div1.style.border = "none";
        let div2 = document.getElementById('gia-tien')
        div2.innerHTML = ``;
        div2.style.border = "none";

        console.log("Removing button...");
        let div3 = document.getElementById('container-button1');
        div3.innerHTML = ``;

        displayAskDetail(bookedTour);
    });

    let bookingInfo = document.getElementById('hoi-thong-tin');
    bookingInfo.addEventListener('submit', c => {
        c.preventDefault();
        monitor.info = c;
        let valid = validate();
        if (valid)
        {
            showCompleteBox();
        }
    });

    monitor.loc = detectChangeLoc();
    monitor.len = detectChangeLen();
    monitor.num = detectChangeNum();
});