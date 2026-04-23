-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 23, 2026 at 11:08 AM
-- Server version: 8.0.30
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_resep_nusantara`
--

-- --------------------------------------------------------

--
-- Table structure for table `recipes`
--

CREATE TABLE `recipes` (
  `id` int NOT NULL,
  `judul` varchar(255) NOT NULL,
  `kategori` varchar(100) DEFAULT NULL,
  `kesulitan` varchar(50) DEFAULT NULL,
  `bahan` text NOT NULL,
  `langkah` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `recipes`
--

INSERT INTO `recipes` (`id`, `judul`, `kategori`, `kesulitan`, `bahan`, `langkah`, `created_at`) VALUES
(1, 'Rendang', 'Makanan Utama', 'Mudah', '[\"Nasi\",\"Santan\",\"Cabai\",\"Bawang merah\",\"Bawang putih\",\"jahe\",\"lengkuas\",\"ketumbar\",\"Daging\",\"kunyit\",\"daun jeruk\",\"daun salam\"]', '[\"Potong daging sapi sesuai selera.\",\"Haluskan bumbu (cabai, bawang merah, bawang putih, jahe, lengkuas, kunyit).\",\"asak santan dengan bumbu, daun jeruk, daun salam, dan serai sampai mendidih.\",\"Masukkan daging, aduk rata.\",\"Masak dengan api kecil sambil diaduk hingga santan mengental.\",\"Lanjutkan memasak sampai kering dan berwarna cokelat gelap (rendang matang).\"]', '2026-04-23 07:05:48'),
(3, 'Pisang Goreng', 'Cemilan', 'Mudah', '[\"Pisang matang  \",\"Tepung terigu\",\"Gula\",\" Air \",\"Minyak goreng\"]', '[\"Campur tepung, gula, dan air sampai jadi adonan.\",\"Kupas dan potong pisang.\",\"Celupkan pisang ke adonan.\",\"Goreng dalam minyak panas sampai keemasan\",\"Angkat dan tiriskan.\"]', '2026-04-23 07:17:28'),
(4, 'Es Teh Manis', 'Minuman', 'Mudah', '[\"Teh celup\",\"Gula \",\"Air panas \",\" Es batu\"]', '[\"Seduh teh dengan air panas\",\"Tambahkan gula, aduk hingga larut.\",\"Diamkan sebentar lalu tuang ke gelas berisi es batu.\",\"Sajikan dingin.\"]', '2026-04-23 07:20:44'),
(5, 'Nasi Goreng ', 'Makanan Utama', 'Mudah', '[\"Nasi Putih\",\"Telur\",\"Bawang putih\",\"Kecap manis\",\"Garam\"]', '[\"Tumis bawang putih hingga harum.\",\"Masukkan telur, orak-arik.\",\"Tambahkan nasi, aduk rata.\",\"Beri kecap manis dan garam, aduk sampai matang.\",\"Sajikan hangat.\"]', '2026-04-23 07:57:11');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `recipes`
--
ALTER TABLE `recipes`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `recipes`
--
ALTER TABLE `recipes`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
