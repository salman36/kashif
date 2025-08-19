CREATE TABLE `driver_letter_system_db`.`users` (`id` INT(11) NOT NULL AUTO_INCREMENT , `name` VARCHAR(255) NULL , `email` VARCHAR(255) NULL , `password` VARCHAR(255) NULL , `roles` VARCHAR(255) NULL , `status` VARCHAR(255) NULL , `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , `updated_at` DATETIME NULL DEFAULT NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;
ALTER TABLE `users` ADD `remember_token` VARCHAR(255) NULL AFTER `password`;
CREATE TABLE `driver_letter_system_db`.`companies` (`id` INT(11) NOT NULL AUTO_INCREMENT , `name` VARCHAR(255) NULL , `letterhead_img` VARCHAR(255) NULL , `footer_img` VARCHAR(255) NULL , `status` VARCHAR(255) NULL , `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , `updated_at` DATETIME NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;

ALTER TABLE `companies` ADD `deleted_at` DATETIME NULL AFTER `status`;
CREATE TABLE `driver_letter_system_db`.`drivers` (`id` INT(11) NOT NULL AUTO_INCREMENT , `name` VARCHAR(255) NULL , `akama_number` VARCHAR(255) NULL , `phone_number` VARCHAR(255) NULL , `car_number` VARCHAR(255) NULL , `company_id` INT(11) NULL , `status` VARCHAR(20) NULL , `can_generate_kashf` TINYINT NOT NULL DEFAULT '0' , `can_generate_aqd` TINYINT(1) NOT NULL DEFAULT '0' , `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , `updated_at` DATETIME NULL , `deleted_at` DATETIME NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;

CREATE TABLE `driver_letter_system_db`.`passengers` (`id` INT(11) NOT NULL AUTO_INCREMENT , `driver_id` INT(11) NULL , `passport_number` VARCHAR(255) NULL , `akama_number` VARCHAR(255) NULL , `visa_number` VARCHAR(255) NULL , `nationality` VARCHAR(255) NULL , `first_name` VARCHAR(255) NULL , `last_name` VARCHAR(255) NULL , `visa_image_path` VARCHAR(255) NULL , `other_details` VARCHAR(255) NULL , `date` DATE NULL , `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , `updated_at` DATETIME NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;
CREATE TABLE `driver_letter_system_db`.`trip` (`id` INT(11) NOT NULL AUTO_INCREMENT , `from` VARCHAR(255) NULL , `to` VARCHAR(255) NULL , `date` DATE NULL , `latter_url` VARCHAR(255) NULL , `is_deleted` TINYINT NOT NULL DEFAULT '0' , `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , `updated_at` DATETIME NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;
ALTER TABLE `trip` ADD `driver_id` INT(11) NULL AFTER `id`;
ALTER TABLE `passengers` CHANGE `pdf_id` `trip_id` INT(11) NULL DEFAULT NULL;
ALTER TABLE `passengers` ADD `remarks` TEXT NULL AFTER `visa_form_path`;

ALTER TABLE `drivers` ADD `car_model` VARCHAR(255) NULL AFTER `car_number`;
ALTER TABLE `drivers` ADD `password` VARCHAR(255) NULL AFTER `can_generate_aqd`, ADD `password_text` VARCHAR(255) NULL AFTER `password`;
ALTER TABLE `users` ADD `password_text` VARCHAR(50) NULL AFTER `password`;