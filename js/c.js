// DON: dat-tour và chatbot
class tourInfo {
    constructor() {
        this.id = null;
        //this.from = "";
        this.loc = "";
        this.length = "";
        this.numBooking = 0;
    }
    

    update() {
        if (sessionStorage.bookedTour)
        {
            let info = sessionStorage.getItem('bookedTour');
            info = JSON.parse(info);
            this.id = info.id;
            //this.from = info.from;
            this.loc = info.loc;
            this.length = info.length;
            this.numBooking = info.numBooking;
        } 
    }

    display() {
        let infoStr = new String;
        for (let i in Object.keys(this))
        {
            let field = "";
            switch (i)
            {
                case '1': 
                    field = "Địa điểm";
                    break;
                case '2': 
                    field = "Thời gian";
                    break;
                case '3': 
                    field = "Số người";
                    break;
                default: 
                    field = "NA";
                    break;
            }
            //console.log(field+ " " +Object.values(this)[i]);
            if ((i != 0) & (field != "NA"))
            {
                infoStr += `<div>${field}: </div>
                            <div>${Object.values(this)[i]}</div>`;                
            }
        }
        return infoStr;
    }

    fetchPrice() {
        let dbs = tours;
        let infoStr = new String;
        for (let i in dbs)
        {
            if (dbs[i].id == this.id)
            {
                let total = dbs[i].gia*this.numBooking;
                infoStr = `<div>Giá: </div>
                            <div>${dbs[i].gia.toLocaleString()}</div>
                            <div>Số người: </div>
                            <div>${this.numBooking}</div>
                            <div>Tổng cộng: </div>
                            <div>${total.toLocaleString()}</div>`;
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
    numBooking: 3
};

sessionStorage.setItem('bookedTour', JSON.stringify(test));

function displayOrder()
{
    let order = new tourInfo();
    order.update();
    let display = order.display();
    console.log(display);

    let element1 = document.getElementById('thong-tin-tour');
    element1.innerHTML += display;

    let displayPrice = order.fetchPrice();
    console.log(displayPrice);

    let element2 = document.getElementById('gia-tien');
    element2.innerHTML += displayPrice;
};

displayOrder();