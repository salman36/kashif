-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 14, 2025 at 08:07 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `driver_letter_system_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `cities`
--

CREATE TABLE `cities` (
  `id` int(11) NOT NULL,
  `city_name` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cities`
--

INSERT INTO `cities` (`id`, `city_name`, `created_at`, `updated_at`) VALUES
(1, 'Riyadh', '2025-07-08 16:18:02', NULL),
(2, 'Jeddah', '2025-07-08 16:18:02', NULL),
(3, 'Mecca', '2025-07-08 16:18:02', NULL),
(4, 'Medina', '2025-07-08 16:18:02', NULL),
(5, 'Dammam', '2025-07-08 16:18:02', NULL),
(6, 'Khobar', '2025-07-08 16:18:02', NULL),
(7, 'Dhahran', '2025-07-08 16:18:02', NULL),
(8, 'Tabuk', '2025-07-08 16:18:02', NULL),
(9, 'Buraidah', '2025-07-08 16:18:02', NULL),
(10, 'Hail', '2025-07-08 16:18:02', NULL),
(11, 'Khamis Mushait', '2025-07-08 16:18:02', NULL),
(12, 'Abha', '2025-07-08 16:18:02', NULL),
(13, 'Najran', '2025-07-08 16:18:02', NULL),
(14, 'Sakaka', '2025-07-08 16:18:02', NULL),
(15, 'Al Bahah', '2025-07-08 16:18:02', NULL),
(16, 'Arar', '2025-07-08 16:18:02', NULL),
(17, 'Al Jubail', '2025-07-08 16:18:02', NULL),
(18, 'Yanbu', '2025-07-08 16:18:02', NULL),
(19, 'Al Qassim', '2025-07-08 16:18:02', NULL),
(20, 'Al Hofuf', '2025-07-08 16:18:02', NULL),
(21, 'Al Mubarraz', '2025-07-08 16:18:02', NULL),
(22, 'Taif', '2025-07-08 16:18:02', NULL),
(23, 'Jazan', '2025-07-08 16:18:02', NULL),
(24, 'Al Khafji', '2025-07-08 16:18:02', NULL),
(25, 'Ras Tanura', '2025-07-08 16:18:02', NULL),
(26, 'Qatif', '2025-07-08 16:18:02', NULL),
(27, 'Al Majma\'ah', '2025-07-08 16:18:02', NULL),
(28, 'Al Kharj', '2025-07-08 16:18:02', NULL),
(29, 'Al Batin', '2025-07-08 16:18:02', NULL),
(30, 'Al Wajh', '2025-07-08 16:18:02', NULL),
(31, 'Al Ula', '2025-07-08 16:18:02', NULL),
(32, 'Turaif', '2025-07-08 16:18:02', NULL),
(33, 'Wadi Al Dawasir', '2025-07-08 16:18:02', NULL),
(34, 'Sharurah', '2025-07-08 16:18:02', NULL),
(35, 'Al Lith', '2025-07-08 16:18:02', NULL),
(36, 'Rabigh', '2025-07-08 16:18:02', NULL),
(37, 'Duba', '2025-07-08 16:18:02', NULL),
(38, 'Al Qurayyat', '2025-07-08 16:18:02', NULL),
(39, 'Al Aflaj', '2025-07-08 16:18:02', NULL),
(40, 'Hotat Bani Tamim', '2025-07-08 16:18:02', NULL),
(41, 'Mahd adh Dhahab', '2025-07-08 16:18:02', NULL),
(42, 'Al Muzahmiyya', '2025-07-08 16:18:02', NULL),
(43, 'Sajir', '2025-07-08 16:18:02', NULL),
(44, 'Makha', '2025-08-07 13:46:22', '2025-08-07 13:46:22');

-- --------------------------------------------------------

--
-- Table structure for table `companies`
--

CREATE TABLE `companies` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `letterhead_img` varchar(255) DEFAULT NULL,
  `footer_img` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `companies`
--

INSERT INTO `companies` (`id`, `name`, `letterhead_img`, `footer_img`, `status`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Company 1', 'company_images/5YD0a9NHuHF2ZTz6Xv4rytUny6CP9OT3V5hm9zGT.png', 'company_images/Hdxfh2NUixvkBAoCrfGv0sbutOtrZ9pihCQj4z29.jpg', 'active', NULL, '2025-05-19 08:06:30', '2025-05-19 08:06:30'),
(2, 'Company 2', 'company_images/FoEwJFvVxj2hNGIrYQpTBT9mrK8ZS5YiOqwq4fxJ.png', 'company_images/3Rnhc2fbqlSEhAxJKK8dKpvUUPFu1MDET7623G4p.jpg', 'active', NULL, '2025-05-19 11:09:27', '2025-08-07 13:39:13'),
(3, 'Muhammad Ijaz', 'company_images/XzvcbLrCQCgm2T4EtW9kZ3V1Wro3IhA623t43YRH.jpg', 'company_images/zZb27c9ra4gG52dFRaIPD1l3BgH4ill6oJyp4Z9Z.jpg', 'active', NULL, '2025-08-11 10:51:46', '2025-08-11 10:51:46');

-- --------------------------------------------------------

--
-- Table structure for table `drivers`
--

CREATE TABLE `drivers` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `akama_number` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `car_number` varchar(255) DEFAULT NULL,
  `car_model` varchar(255) DEFAULT NULL,
  `company_id` int(11) DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  `can_generate_kashf` tinyint(4) NOT NULL DEFAULT 0,
  `can_generate_aqd` tinyint(1) NOT NULL DEFAULT 0,
  `password` varchar(255) DEFAULT NULL,
  `password_text` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `drivers`
--

INSERT INTO `drivers` (`id`, `name`, `akama_number`, `phone_number`, `car_number`, `car_model`, `company_id`, `status`, `can_generate_kashf`, `can_generate_aqd`, `password`, `password_text`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'ijaz malik', '0302456901245', '0306789455', '1234', 'P2', 1, 'active', 1, 1, '$2y$12$uBZ1d9V6Y238rsLfEFkuRObyxyhxEudVfCho1gppHEsHRJN80iSy6', '1234', '2025-05-19 08:07:08', '2025-08-07 12:51:34', NULL),
(2, 'Driver 2', '834765743563485', '030214547788', 'LHR-2024-25', NULL, 2, 'active', 1, 1, NULL, NULL, '2025-05-19 11:10:26', '2025-05-19 11:10:26', NULL),
(3, 'Test Drivee rwerew', '7654789435798345', '494549574543', '78245', 'P1', 2, 'active', 1, 1, '$2y$12$xfCY5uS6XvM0Wil2M93sDO4.RFVMTaAZZg0ozHg7J6CXhnCSzAoXy', 'test', '2025-08-01 16:48:45', '2025-08-01 16:48:45', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(2, '2019_08_19_000000_create_failed_jobs_table', 1),
(3, '2019_12_14_000001_create_personal_access_tokens_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `passengers`
--

CREATE TABLE `passengers` (
  `id` int(11) NOT NULL,
  `driver_id` int(11) NOT NULL,
  `trip_id` int(11) DEFAULT NULL,
  `date` date NOT NULL DEFAULT curdate(),
  `id_type` varchar(255) DEFAULT NULL,
  `id_number` varchar(100) NOT NULL,
  `nationality` varchar(100) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `visa_form_path` varchar(255) DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `is_deleted` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `passengers`
--

INSERT INTO `passengers` (`id`, `driver_id`, `trip_id`, `date`, `id_type`, `id_number`, `nationality`, `first_name`, `full_name`, `visa_form_path`, `remarks`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 1, '2025-05-19', 'passport_number', '3021456875156', 'Pakistani', 'Muhammad', 'Malik M Ijaz', 'visa_forms/u9YzPjAC4XXrUDyvbItJvDNXvgTpwpogziJfZMZX.png', 'I have 5 childs with me', 0, '2025-05-19 03:12:39', '2025-05-19 08:12:39'),
(2, 1, 2, '2025-05-19', 'passport_number', '111111111', 'Pakistani', 'taq-php', 'Malik Ijaz', 'visa_forms/AgAqqXHvHOo7Wmcg5ixZvfqhvFPEk3ctQEkQCzfw.png', 'null', 0, '2025-05-19 05:57:26', '2025-08-11 07:43:05'),
(3, 1, 2, '2025-05-19', 'akama_number', '22222222222', 'Pakistani', 'MIjaz', 'Malik Muhammad  Ijaz', 'visa_forms/GOgSkUCyb0sY0LlI59SNa3r158O0NjwHuu6wMbAD.png', 'null', 0, '2025-05-19 05:57:26', '2025-08-11 07:43:10'),
(4, 1, 2, '2025-05-19', 'akama_number', '33333333', 'Pakistani', 'Ijaz', 'Malik IJaz', 'visa_forms/o3C1quzUaOL9NUX2QdtyZ5goppHaUiULpQTlwYeY.png', 'null', 0, '2025-05-19 05:57:26', '2025-08-11 07:43:08'),
(5, 2, 3, '2025-05-19', 'passport_number', '76358734586435', 'Pakistani', 'Malik', 'Ijaz Bashir', 'visa_forms/fABXw9n0VUsZlAGlBach9QOmLBQOm68Ya0z3ICJa.jpg', 'I have 5 More Passngers', 0, '2025-05-19 06:12:49', '2025-05-19 11:12:49'),
(12, 1, 10, '2025-05-22', 'passport_number', '3465746547856', 'Pakistani', 'LHR-3454', 'Malik Ijaz Bashir', 'visa_forms/cljyhkA2KSjuLAZwt06LjMdMLKXitdLj2I0XsE7G.png', NULL, 0, '2025-05-22 08:00:42', '2025-05-22 13:00:42'),
(13, 1, 11, '2025-05-27', 'passport_number', '4223-43432-434-3423', 'Pakistani', 'Malik', 'Malik Irfan', 'visa_forms/aVBEBOJ4Yp2DHW0Rs1w1hi3s902d80kS1kdmjTbA.png', NULL, 0, '2025-05-27 13:24:01', '2025-05-27 18:24:01'),
(14, 1, 12, '2025-05-27', 'akama_number', '34234324234', 'Pakistani', 'Malik', 'Malik Irfan', 'visa_forms/lAGIJAXUhqWcUrJXhGntM8CGIl5bBfaOPFVMeb5R.png', NULL, 0, '2025-05-27 13:49:57', '2025-05-27 18:49:57'),
(15, 1, 13, '2025-05-27', 'akama_number', '435345345', 'Pakistani', 'Bilal', 'Malik Bilal', 'visa_forms/QScH360iJmkDeNh5XWKzEGGhrXk8X4uzJnB4ypVx.png', NULL, 0, '2025-05-27 14:00:32', '2025-05-27 19:00:32'),
(16, 1, 14, '2025-06-05', 'passport_number', '45345345', 'Pakistani', 'Muhammad Ijaz', 'Malik Ijaz', 'visa_forms/z27TsYCnqcnMvpyU0yJTPcWq5cqQoNppCjYh06kP.png', NULL, 0, '2025-06-05 12:31:12', '2025-06-05 17:31:12'),
(17, 1, 14, '2025-06-05', 'passport_number', '3660341425607', 'Pakistani', 'taq-php developer', 'Malik Ijaz', 'visa_forms/C1FzSOs03WhJCFotjkWWPSi1fuPNbj67BFe3hZ3y.png', NULL, 0, '2025-06-05 12:31:12', '2025-06-05 17:31:12'),
(18, 1, 14, '2025-06-05', 'akama_number', '7865-435454-43', 'Pakistani', 'Muhammad Husnain', 'Malik ALi', 'visa_forms/GqNaqbwaHJDZ39AySETR4Ihn3w5a2AafH6FPlPSd.png', NULL, 0, '2025-06-05 12:31:12', '2025-06-05 17:31:12'),
(19, 1, 15, '2025-06-06', 'passport_number', '76358734586435', 'Pakistani', 'Muhammad Husnain', 'Malik Ijaz', 'visa_forms/q1gEQXTXj4oFdYnWNtGSYgJS1274qk9GGpMWWOnw.png', NULL, 0, '2025-06-06 00:28:57', '2025-06-06 05:28:57'),
(20, 1, 15, '2025-06-06', 'visa_number', '7865-435454-43', 'Pakistani', 'taq-php developer', 'Malik ALi', 'visa_forms/JoyC3gQU2lKPezesNdijOzAycJ4KioOaG6uA76Uw.png', NULL, 0, '2025-06-06 00:28:57', '2025-06-06 05:28:57'),
(21, 1, 16, '2025-06-06', 'passport_number', '435345435435', '34543534', 'Muhammad Husnain', 'test chxzcgzx', 'visa_forms/Aowr8gKOr2pNvtMOfB4rK5jIJdkgHOxkikbuKUN4.png', NULL, 0, '2025-06-06 00:32:20', '2025-06-06 05:32:20'),
(22, 2, 17, '2025-06-06', 'akama_number', '78345754756345', 'Pakistani', 'Muhammad Ijaz', 'Malik ALi', 'visa_forms/wdcpiEQbi8TyQMPA7es8aRwpwHEX0UDDdv7OzxeR.png', NULL, 0, '2025-06-06 12:29:18', '2025-06-06 17:29:18'),
(23, 2, 18, '2025-06-10', 'akama_number', '3660341425607', 'Pakistani', 'Muhammad Ijaz', 'Malik Ijaz', 'visa_forms/gu4lNdTRCYmd6HTUF56YlStIRraqa2XaAXzrQwFK.png', NULL, 0, '2025-06-09 22:40:26', '2025-06-10 03:40:26'),
(24, 1, 19, '2025-06-12', 'passport_number', '2342342342', 'Pakistani', 'TEST 423', 'TETS', 'visa_forms/XxRmW12ii80JEV8RlDKe2wVIC9vCFSFQjP2VejLZ.png', NULL, 0, '2025-06-12 05:11:08', '2025-06-12 10:11:08'),
(25, 1, 20, '2025-06-12', 'passport_number', '34554353', 'Pakistani', 'AHmad', 'Ahmed ALi', 'visa_forms/oUk57Vkp5bKDpVrILbLN4avIT7Tv5QDTWzIB0lnr.png', NULL, 0, '2025-06-12 05:14:24', '2025-06-12 10:14:24'),
(28, 2, 23, '2025-07-08', 'akama_number', '78345754756345', 'Pakistani', 'taq-php developer', 'Malik ALi', 'visa_forms/bZpuAsWFlJ83ZriZXej8iImKLBLmm92xvzAJ7PU9.png', NULL, 0, '2025-07-08 03:09:36', '2025-07-08 08:09:36'),
(29, 1, 24, '2025-07-08', 'passport_number', '78345754756345', 'Pakistani', 'taq-php developer', 'Malik Ijaz', 'visa_forms/nIfHN7geE7aHVKHjXP0aJk6bj9wWmvS2ftG3o66V.png', NULL, 0, '2025-07-08 05:13:59', '2025-07-08 10:13:59'),
(30, 1, 24, '2025-07-08', 'akama_number', '3660341425607', 'Pakistani', 'Muhammad Husnain', 'Test Last', 'visa_forms/kaKlP52knte046R66jO1kpvmRTircP81h8ZyDy8B.png', NULL, 0, '2025-07-08 05:13:59', '2025-07-08 10:13:59'),
(32, 1, 28, '2025-08-05', NULL, '7865-435454-43', 'Pakistani', NULL, 'Malik Ijaz', 'http://127.0.0.1:8000/storage/http://127.0.0.1:8000/storage/http://127.0.0.1:8000/storage', '5 persons', 0, '2025-08-05 04:46:32', '2025-08-11 07:42:40'),
(33, 1, 29, '2025-08-05', NULL, '303463247', 'Pakistani', NULL, 'Malik Ijaz', 'visa_forms/1JaFqZYpGJtCdn8XsjWsA2foykYjEhdRFFGaNABu.jpg', 'Nill', 0, '2025-08-05 04:51:37', '2025-08-07 13:47:47'),
(34, 2, 30, '2025-08-07', NULL, '453654646', 'Pakistani', NULL, 'Malik Ahmed ALi', 'visa_forms/ESXB1pP7ssSF0USyIZHSGlCVhnob7rJHOFuB1Xpx.png', '7 More Passngers', 0, '2025-08-07 08:00:06', '2025-08-07 13:26:25'),
(35, 1, 31, '2025-08-11', NULL, '7865-435454-43', 'Pakistani', NULL, 'Malik Ijaz', 'visa_forms/HeBgRc9iUyBaMsrAghoLBs09M02vmFBUQqM6oTbh.png', '5 persons', 0, '2025-08-11 02:29:28', '2025-08-11 07:39:59'),
(36, 1, 32, '2025-08-11', NULL, '78345754756345', 'India', NULL, 'Malik Ijaz', NULL, '', 0, '2025-08-11 02:40:52', '2025-08-11 07:42:03'),
(37, 1, 32, '2025-08-11', NULL, '78345754756345', 'Iran', NULL, 'Test3', NULL, '', 0, '2025-08-11 02:40:52', '2025-08-11 07:42:19'),
(38, 1, 33, '2025-08-11', NULL, '43243243434', 'Pakistani', NULL, 'test234', NULL, '6 persons', 0, '2025-08-11 02:44:43', '2025-08-11 07:44:56'),
(41, 1, 35, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(42, 1, 35, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(43, 1, 35, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(44, 1, 35, '2025-08-11', NULL, '7865-435454-43', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(45, 1, 35, '2025-08-11', NULL, '7865-435454-43', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(46, 1, 35, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Muhammad Husnain', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(47, 1, 35, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Test Last', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(48, 1, 35, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik ALi', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(49, 1, 35, '2025-08-11', NULL, '3660341425607', 'Pakistani', NULL, 'Malik Muhammad  Ijaz', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(50, 1, 35, '2025-08-11', NULL, '7865-435454-43', 'Pakistani', NULL, 'Malik ALi', NULL, NULL, 0, '2025-08-11 03:16:41', '2025-08-11 08:16:41'),
(51, 1, 36, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:26:05', '2025-08-11 08:26:05'),
(52, 1, 36, '2025-08-11', NULL, '3660341425607', 'Pakistani', NULL, 'Malik ALi', NULL, NULL, 0, '2025-08-11 03:26:05', '2025-08-11 08:26:05'),
(53, 1, 37, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 03:33:21', '2025-08-11 08:33:21'),
(54, 1, 37, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik ALi', NULL, NULL, 0, '2025-08-11 03:33:21', '2025-08-11 08:33:21'),
(55, 2, 38, '2025-08-11', NULL, '5454357984593473', 'Pakistani', NULL, 'Ali Ahmad', NULL, NULL, 0, '2025-08-11 04:39:31', '2025-08-11 09:39:31'),
(56, 2, 38, '2025-08-11', NULL, '59439545953497', 'Pakistani', NULL, 'Asger Ali', NULL, NULL, 0, '2025-08-11 04:39:31', '2025-08-11 09:39:31'),
(57, 1, 39, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 05:12:02', '2025-08-11 10:12:02'),
(58, 1, 39, '2025-08-11', NULL, '33123123564', 'Pakistani', NULL, 'Muhammad Husnain', NULL, NULL, 0, '2025-08-11 05:12:02', '2025-08-11 10:12:02'),
(59, 1, 40, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, 'null', 0, '2025-08-11 05:45:07', '2025-08-11 10:47:38'),
(60, 1, 41, '2025-08-11', NULL, '78345754756345', 'Pakistani', NULL, 'Malik Ijaz', NULL, NULL, 0, '2025-08-11 05:48:56', '2025-08-11 10:48:56'),
(61, 1, 41, '2025-08-11', NULL, '7865-435454-43', 'Pakistani', NULL, 'Malik Muhammad  Ijaz', NULL, NULL, 0, '2025-08-11 05:48:56', '2025-08-11 10:48:56'),
(62, 1, 41, '2025-08-11', NULL, '76358734586435', 'Pakistani', NULL, 'Muhammad Husnain', NULL, NULL, 0, '2025-08-11 05:48:56', '2025-08-11 10:48:56');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `trips`
--

CREATE TABLE `trips` (
  `id` int(11) NOT NULL,
  `driver_id` int(11) DEFAULT NULL,
  `from` varchar(255) DEFAULT NULL,
  `to` varchar(255) DEFAULT NULL,
  `date` date DEFAULT NULL,
  `latter_url` varchar(255) DEFAULT NULL,
  `is_deleted` tinyint(4) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `trips`
--

INSERT INTO `trips` (`id`, `driver_id`, `from`, `to`, `date`, `latter_url`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 'Riyadh', 'Jeddah', '2025-05-19', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_1.pdf', 0, '2025-05-19 08:12:39', '2025-05-19 08:12:39'),
(2, 1, 'Khamis Mushait', 'Sakaka', '2025-05-19', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_2.pdf', 0, '2025-05-19 10:57:26', '2025-08-11 07:43:05'),
(3, 2, 'Dammam', 'Khamis Mushait', '2025-05-19', 'storage/pdfs/COMPANY_2_DRIVER_2_LHR-2024-25_3.pdf', 0, '2025-05-19 11:12:49', '2025-05-19 11:12:49'),
(10, 1, 'Medina', 'Buraidah', '2025-05-22', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_10.pdf', 0, '2025-05-22 13:00:42', '2025-05-22 13:00:42'),
(11, 1, 'Hail', 'Najran', '2025-05-27', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_11.pdf', 0, '2025-05-27 18:24:01', '2025-05-27 18:24:01'),
(12, 1, 'Khobar', 'Al Bahah', '2025-05-27', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_12.pdf', 0, '2025-05-27 18:49:57', '2025-05-27 18:49:57'),
(13, 1, 'Sakaka', 'Arar', '2025-05-27', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_13.pdf', 0, '2025-05-27 19:00:32', '2025-05-27 19:00:32'),
(14, 1, 'Khamis Mushait', 'Hail', '2025-06-05', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_14.pdf', 0, '2025-06-05 17:31:12', '2025-06-05 17:31:12'),
(15, 1, 'Mecca', 'Khobar', '2025-06-06', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_15.pdf', 0, '2025-06-06 05:28:57', '2025-06-06 05:28:57'),
(16, 1, 'Jeddah', 'Dammam', '2025-06-06', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_16.pdf', 0, '2025-06-06 05:32:20', '2025-06-06 05:32:20'),
(17, 2, 'Abha', 'Al Bahah', '2025-06-06', 'storage/pdfs/COMPANY_2_DRIVER_2_LHR-2024-25_17.pdf', 0, '2025-06-06 17:29:18', '2025-06-06 17:29:18'),
(18, 2, 'Najran', 'Sakaka', '2025-06-10', 'storage/pdfs/COMPANY_2_DRIVER_2_LHR-2024-25_18.pdf', 0, '2025-06-10 03:40:26', '2025-06-10 03:40:26'),
(19, 1, 'TEST', 'TEST 4234', '2025-06-12', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_19.pdf', 0, '2025-06-12 10:11:08', '2025-06-12 10:11:08'),
(20, 1, 'Jeddah', 'Dhahran', '2025-06-12', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_20.pdf', 0, '2025-06-12 10:14:24', '2025-08-03 04:22:55'),
(23, 2, 'Al Bahah', 'Al Bahah', '2025-07-08', 'storage/pdfs/COMPANY_2_DRIVER_2_LHR-2024-25_23.pdf', 0, '2025-07-08 08:09:36', '2025-07-08 08:09:36'),
(24, 2, 'Medina', 'Mahd adh Dhahab', '2025-08-03', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_LHR-2025_24.pdf', 0, '2025-07-08 10:13:59', '2025-08-03 04:10:40'),
(28, 1, 'Khamis Mushait', 'Khamis Mushait', '2025-08-05', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_28.pdf', 0, '2025-08-05 09:46:32', '2025-08-05 09:46:32'),
(29, 1, 'Makha', 'Medina', '2025-08-06', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_29.pdf', 0, '2025-08-05 09:51:37', '2025-08-07 13:48:31'),
(30, 2, 'Medina', 'Buraidah', '2025-08-07', 'storage/pdfs/COMPANY_2_DRIVER_2_LHR-2024-25_30.pdf', 0, '2025-08-07 13:00:06', '2025-08-07 13:00:06'),
(31, 1, 'Hail', 'Khamis Mushait', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_31.pdf', 0, '2025-08-11 07:29:28', '2025-08-11 07:29:29'),
(32, 1, 'Tabuk', 'Hail', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_32.pdf', 0, '2025-08-11 07:40:52', '2025-08-11 07:40:52'),
(33, 1, 'Makha', 'Medina', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_33.pdf', 0, '2025-08-11 07:44:43', '2025-08-11 07:45:17'),
(35, 1, 'Buraidah', 'Abha', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_35.pdf', 0, '2025-08-11 08:16:41', '2025-08-11 08:16:41'),
(36, 1, 'Mecca', 'Dhahran', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_36.pdf', 0, '2025-08-11 08:26:05', '2025-08-11 08:26:06'),
(37, 1, 'Khamis Mushait', 'Abha', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_37.pdf', 0, '2025-08-11 08:33:21', '2025-08-11 08:33:21'),
(38, 1, 'Tabuk', 'Buraidah', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_38.pdf', 0, '2025-08-11 09:39:31', '2025-08-11 09:40:06'),
(39, 1, 'Abha', 'Buraidah', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_39.pdf', 0, '2025-08-11 10:12:02', '2025-08-11 10:12:02'),
(40, 1, 'Mecca', 'Khamis Mushait', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_40.pdf', 0, '2025-08-11 10:45:07', '2025-08-11 10:45:07'),
(41, 1, 'Abha', 'Najran', '2025-08-11', 'storage/pdfs/COMPANY_1_IJAZ_MALIK_1234_41.pdf', 0, '2025-08-11 10:48:56', '2025-08-11 10:48:56');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `password_text` varchar(50) DEFAULT NULL,
  `remember_token` varchar(255) DEFAULT NULL,
  `roles` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `password_text`, `remember_token`, `roles`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Admin2', 'admin@gmail.com', '$2y$12$L8xrdUM/oLq7hpd7ftbUgu2pPHYlZdQiKUg8z/7TH27HYm7uJ4Hl.', '1122', NULL, 'super_admin', 'active', '2025-04-21 10:10:14', '2025-08-05 18:15:51');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cities`
--
ALTER TABLE `cities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `drivers`
--
ALTER TABLE `drivers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `passengers`
--
ALTER TABLE `passengers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `trips`
--
ALTER TABLE `trips`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cities`
--
ALTER TABLE `cities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=45;

--
-- AUTO_INCREMENT for table `companies`
--
ALTER TABLE `companies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `drivers`
--
ALTER TABLE `drivers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `passengers`
--
ALTER TABLE `passengers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=63;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `trips`
--
ALTER TABLE `trips`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
