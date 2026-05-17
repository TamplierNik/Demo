-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Хост: 127.0.0.1:3306
-- Время создания: Май 17 2026 г., 18:09
-- Версия сервера: 8.0.30
-- Версия PHP: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- База данных: `AutoSchool`
--

-- --------------------------------------------------------

--
-- Структура таблицы `Машины`
--

CREATE TABLE `Машины` (
  `ID_car` int NOT NULL,
  `Марка` varchar(100) DEFAULT NULL,
  `Прогон` varchar(100) DEFAULT NULL,
  `Номер регистрации` varchar(6) DEFAULT NULL,
  `ID_type` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Дамп данных таблицы `Машины`
--

INSERT INTO `Машины` (`ID_car`, `Марка`, `Прогон`, `Номер регистрации`, `ID_type`) VALUES
(1, 'Вольво', '1155 км', 'Р650АН', 1),
(2, 'Шкода', '15 км', 'Г825КР', 2);

-- --------------------------------------------------------

--
-- Структура таблицы `Заявка`
--

CREATE TABLE `Заявка` (
  `ID_application` int NOT NULL,
  `ID_student` int NOT NULL,
  `ID_teacher` int NOT NULL,
  `ID_car` int NOT NULL,
  `Дата начала обучения` date DEFAULT NULL,
  `Срок обучения` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Дамп данных таблицы `Заявка`
--

INSERT INTO `Заявка` (`ID_application`, `ID_student`, `ID_teacher`, `ID_car`, `Дата начала обучения`, `Срок обучения`) VALUES
(1, 1, 1, 1, '2026-01-14', '5 лет');

-- --------------------------------------------------------

--
-- Структура таблицы `Тип машины`
--

CREATE TABLE `Тип машины` (
  `ID_type` int NOT NULL,
  `Тип конфигурации машины` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Дамп данных таблицы `Тип машины`
--

INSERT INTO `Тип машины` (`ID_type`, `Тип конфигурации машины`) VALUES
(1, 'Автоматика'),
(2, 'Механика');

-- --------------------------------------------------------

--
-- Структура таблицы `Учителя`
--

CREATE TABLE `Учителя` (
  `ID_teacher` int NOT NULL,
  `ФИО` varchar(100) DEFAULT NULL,
  `Номер телефона` varchar(20) DEFAULT NULL,
  `Дата рождения` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Дамп данных таблицы `Учителя`
--

INSERT INTO `Учителя` (`ID_teacher`, `ФИО`, `Номер телефона`, `Дата рождения`) VALUES
(1, 'Радар Назар Раконович', '+7 908 888 88 88', '2020-02-20'),
(2, 'Зарянко Габриэль Ковикович', '+7 908 888 88 88', '2030-05-20');

-- --------------------------------------------------------

--
-- Структура таблицы `Ученики`
--

CREATE TABLE `Ученики` (
  `ID_student` int NOT NULL,
  `ФИО` varchar(111) DEFAULT NULL,
  `Дата рождения` varchar(10) DEFAULT NULL,
  `Номер телефона` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Возраст` varchar(2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Дамп данных таблицы `Ученики`
--

INSERT INTO `Ученики` (`ID_student`, `ФИО`, `Дата рождения`, `Номер телефона`, `Возраст`) VALUES
(1, 'Иванов Иван Иванович', '10.10.1999', '+7 908 888 88 88', '23'),
(2, 'Сидоров Сидор Сидорович', '07.07.1997', '+7 908 888 88 88', '23');

--
-- Индексы сохранённых таблиц
--

--
-- Индексы таблицы `Машины`
--
ALTER TABLE `Машины`
  ADD PRIMARY KEY (`ID_car`),
  ADD KEY `ID_type` (`ID_type`);

--
-- Индексы таблицы `Заявка`
--
ALTER TABLE `Заявка`
  ADD PRIMARY KEY (`ID_application`),
  ADD KEY `ID_student` (`ID_student`),
  ADD KEY `ID_teacher` (`ID_teacher`),
  ADD KEY `ID_car` (`ID_car`);

--
-- Индексы таблицы `Тип машины`
--
ALTER TABLE `Тип машины`
  ADD PRIMARY KEY (`ID_type`);

--
-- Индексы таблицы `Учителя`
--
ALTER TABLE `Учителя`
  ADD PRIMARY KEY (`ID_teacher`);

--
-- Индексы таблицы `Ученики`
--
ALTER TABLE `Ученики`
  ADD PRIMARY KEY (`ID_student`);

--
-- AUTO_INCREMENT для сохранённых таблиц
--

--
-- AUTO_INCREMENT для таблицы `Машины`
--
ALTER TABLE `Машины`
  MODIFY `ID_car` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT для таблицы `Заявка`
--
ALTER TABLE `Заявка`
  MODIFY `ID_application` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT для таблицы `Тип машины`
--
ALTER TABLE `Тип машины`
  MODIFY `ID_type` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT для таблицы `Учителя`
--
ALTER TABLE `Учителя`
  MODIFY `ID_teacher` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT для таблицы `Ученики`
--
ALTER TABLE `Ученики`
  MODIFY `ID_student` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Ограничения внешнего ключа сохраненных таблиц
--

--
-- Ограничения внешнего ключа таблицы `Машины`
--
ALTER TABLE `Машины`
  ADD CONSTRAINT `машины_ibfk_1` FOREIGN KEY (`ID_type`) REFERENCES `Тип машины` (`ID_type`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Ограничения внешнего ключа таблицы `Заявка`
--
ALTER TABLE `Заявка`
  ADD CONSTRAINT `заявка_ibfk_1` FOREIGN KEY (`ID_student`) REFERENCES `Ученики` (`ID_student`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `заявка_ibfk_2` FOREIGN KEY (`ID_teacher`) REFERENCES `Учителя` (`ID_teacher`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `заявка_ibfk_3` FOREIGN KEY (`ID_car`) REFERENCES `Машины` (`ID_car`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
