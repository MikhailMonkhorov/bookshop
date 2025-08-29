fetch('data.json')
    .then(response => response.json())
    .then(jsonData => console.log(jsonData))



class Book {
    static container = document.getElementById("cont");
    static count = 0;

    constructor(img_url, author, title, cost) {
        this.img_url = img_url;
        this.author = author;
        this.title = title;
        this.cost = cost;
    }

    #addOption(){
        const opt = document.createElement("option");
        opt.value = Book.count;
        opt.innerText = this.author;
        inputState.appendChild(opt)
    }

    create() {
        Book.count++;
        const html = `<img src=${this.img_url} class="card-img-top h-75">
        <div class="card-body ">
        <h5 class="card-title">${this.author}</h5>
        <p class="card-text col-100 text-truncate">${this.title}</p>
        <button href="#" class="btn btn-primary" style="background-color: rgb(128, 0, 0);" onclick="select(${Book.count})">${this.cost}</button></div>`;
        const div = document.createElement("div");
        div.classList.add("card", "badge", "bg-primary", "text-wrap", "w-25", "p-3");
        div.style.width = "18rem";
        div.style.margin = "10px";
        div.innerHTML = html;
        Book.container.prepend(div)
        this.#addOption()
    }
}

const book1 = new Book('img/книга4.jpg', 'Евгений Пермяк. Сказки', 'В книгу вошли удивительные, неповторимые в своей простоте и гениальности сказки, в которых читатель не найдет вымышленных образов, потому что Евгений Пермяк в них не нуждается: в его произведениях живут совершенно реальные персонажи, взятые из настоящей жизни. И вы их обязательно узнаете!', 'Купить');

const book2 = new Book('img/книга1.jpg', 'Любимые сказки', 'Перед вами замечательный сборник сказок с красочными иллюстрациями. Каждая встреча со сказкой не только доставляет радость, но и приносит огромную пользу: вы вскоре отметите, что ваш малыш сопереживает сказочным героям, учится понимать, что такоедобро и зло, знакомится с окружающим миром и с удовольствием пересказывает своими словами сюжетылюбимых сказок', 'Купить');

const book3 = new Book('img/книга2.jpg', 'Золушка. | Перро Шарль', 'Серия "Мои первые книжки" - это лучшие произведения для самых маленьких. Любимые русские и зарубежные сказки, хорошие стихи, весёлые загадки и потешки', 'Купить')

const book4 = new Book('img/книга3.webp', 'Золотая книга сказок', 'В издании представлены известные народные сказки: "Как Мышь жениха выбирала", "Сказка о хитрой Лисе и доверчивом Петушке", "Как Иван Змея одолел", "Сказка о Лисе-обманщице" и др. Старые добрые произведения не теряют своей актуальности и сегодня, так как раскрывают идеалы добра и справедливости, а забавные похождения и хитроумные уловки сказочных персонажей никого не оставят равнодушным. Книга отлично иллюстрирована, что сделает ее чтение более увлекательным. Для дошкольного и младшего школьного возраста.', 'Купить')



book1.create()
book2.create()
book3.create()
book4.create()


function select(value){
    inputState.value = value;
}


function buy(){
const names = document.getElementById('specificSizeInputName').value;

const email = document.getElementById('inputEmail4').value;

const adres = document.getElementById('inputAddress').value;

const city = document.getElementById('inputCity').value;

const book = inputState.options[inputState.value-1].innerText;

namethx.innerHTML = `Спасибо ${names}, что заказли у нас "${book}". Чек мы отправим на ваш email:${email},
а книгу отправим по указанному адресу:"г.${city} ул.${adres}"`;
}
