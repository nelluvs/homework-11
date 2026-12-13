// ДЗ урока — «Анкета студента»
// Пишите код под каждым заданием. Результат смотрите в консоли браузера.

// Задание 1. Переменные
// Создайте константу firstName со своим именем
// и переменную age со своим возрастом. Выведите обе в консоль.
const firstName = 'Anel';
let age = 23;
console.log(firstName);
console.log(age)

// Задание 2. Найдите ошибку
// Раскомментируйте 2 строки ниже (уберите //), сохраните и прочитайте
// красную ошибку в консоли. Исправьте ОДНО слово, чтобы ошибки не было.
let course = 'Fullstack';
course = 'Fullstack-разработка';
//ошибка: Uncaught TypeError: Assignment to constant variable. at index.js:16:8 (anonymous)	@	index.js:16//
console.log(course)



// Задание 3. Типы
// Создайте 5 переменных разных типов: string, number, boolean, undefined, null.
// Для каждой выведите console.log(typeof ...).
// Рядом в комментарии напишите, что вывела консоль.
let text = "my-text";
console.log(text);
let count = 23;
console.log(count);
let isKid = true;
console.log(isKid);
let data;
console.log(data);
let selectedname = null;
console.log(selectedname)


// Задание 4. Объект
// Создайте объект student со свойствами: name, age, city, isStudent.
// Поменяйте city через точку. Выведите student и student.name.
let student = {
    name: "Anel",
    age: 23,
    city: "Astana",
    isStudent: true
};
student.city = "Almaty";
console.log(student);
console.log(student.name)


// Задание 5. Массив
// Создайте массив hobbies из 3 своих увлечений.
// Добавьте 4-е увлечение по индексу. Выведите первое увлечение и длину массива.
let hobbies = ['drawing', 'gaming', 'reading'];
hobbies[3] = 'watching TV';
console.log(hobbies[0]);
console.log(hobbies.length);

// Задание 6. Функции
// а) Напишите функцию introduce(name, city), которая выводит в консоль:
//    «Меня зовут ..., я из ...». Вызовите её 2 раза с разными аргументами.
// б) Напишите функцию toMinutes(hours), которая ВОЗВРАЩАЕТ число минут
//    (hours * 60). Выведите в консоль toMinutes(2).
function introduce(name, city) {
    console.log('Меня зовут ' + name + ', ' + 'я из ' + city);
}

introduce('Анель','Астана');
introduce('Анель');

function toMinutes(hours) {
    return (hours * 60);
}

console.log(toMinutes(2))

// Бонус. Сколько вызовов функций в строке ниже? Ответ — в комментарии.
console.log(toMinutes(3));
//180
