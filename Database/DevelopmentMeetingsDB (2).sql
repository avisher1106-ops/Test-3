-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: mysql:3306
-- Generation Time: יוני 14, 2026 בזמן 03:56 PM
-- גרסת שרת: 8.4.9
-- PHP Version: 8.3.31

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `DevelopmentMeetingsDB`
--

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `DevelopmentTeams`
--

CREATE TABLE `DevelopmentTeams` (
  `team_id` int NOT NULL,
  `team_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- הוצאת מידע עבור טבלה `DevelopmentTeams`
--

INSERT INTO `DevelopmentTeams` (`team_id`, `team_name`) VALUES
(1, 'Team UI'),
(2, 'Team Mobile'),
(3, 'Team React'),
(4, 'Team Backend');

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `Meetings`
--

CREATE TABLE `Meetings` (
  `meeting_id` int NOT NULL,
  `team_id` int NOT NULL,
  `title` varchar(150) NOT NULL DEFAULT 'Untitled Meeting',
  `start_datetime` datetime NOT NULL,
  `end_datetime` datetime NOT NULL,
  `description` text,
  `meeting_room` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- הוצאת מידע עבור טבלה `Meetings`
--

INSERT INTO `Meetings` (`meeting_id`, `team_id`, `title`, `start_datetime`, `end_datetime`, `description`, `meeting_room`) VALUES
(12, 1, 'Sprint Planning Q3', '2026-07-01 09:00:00', '2026-07-01 10:30:00', 'Planning sprint Q3', 'Blue Room'),
(13, 1, 'Design Review', '2026-05-15 11:00:00', '2026-05-15 13:00:00', 'UI design review session', 'New York Room'),
(14, 2, 'Mobile Release v3', '2026-07-10 11:00:00', '2026-07-10 12:30:00', 'Release version 3.0 to App Store', 'Large Board Room'),
(15, 2, 'Bug Bash', '2026-04-20 09:00:00', '2026-04-20 17:00:00', 'Fix all bugs before release', 'Blue Room'),
(16, 3, 'React 19 Workshop', '2026-07-05 07:00:00', '2026-07-05 10:00:00', 'React 19 new features workshop', 'New York Room'),
(17, 3, 'Code Review Session', '2026-05-28 13:00:00', '2026-05-28 14:00:00', 'Sprint 40 code review', 'Blue Room'),
(18, 4, 'API Design Meeting', '2026-06-30 09:00:00', '2026-06-30 10:00:00', 'Design new REST API endpoints', 'New York Room'),
(19, 4, 'DB Optimization', '2026-05-01 14:00:00', '2026-05-01 15:30:00', 'Query performance optimization', 'Large Board Room');

--
-- Indexes for dumped tables
--

--
-- אינדקסים לטבלה `DevelopmentTeams`
--
ALTER TABLE `DevelopmentTeams`
  ADD PRIMARY KEY (`team_id`);

--
-- אינדקסים לטבלה `Meetings`
--
ALTER TABLE `Meetings`
  ADD PRIMARY KEY (`meeting_id`),
  ADD KEY `team_id` (`team_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `DevelopmentTeams`
--
ALTER TABLE `DevelopmentTeams`
  MODIFY `team_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `Meetings`
--
ALTER TABLE `Meetings`
  MODIFY `meeting_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- הגבלות לטבלאות שהוצאו
--

--
-- הגבלות לטבלה `Meetings`
--
ALTER TABLE `Meetings`
  ADD CONSTRAINT `meetings_ibfk_1` FOREIGN KEY (`team_id`) REFERENCES `DevelopmentTeams` (`team_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
