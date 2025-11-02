CREATE TABLE `pluggy_accounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`itemId` int NOT NULL,
	`accountId` varchar(255) NOT NULL,
	`type` varchar(50) NOT NULL,
	`name` varchar(255),
	`number` varchar(50),
	`balance` int NOT NULL DEFAULT 0,
	`currency` varchar(10) NOT NULL DEFAULT 'BRL',
	`status` varchar(50) NOT NULL DEFAULT 'ACTIVE',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `pluggy_accounts_id` PRIMARY KEY(`id`),
	CONSTRAINT `pluggy_accounts_accountId_unique` UNIQUE(`accountId`)
);
--> statement-breakpoint
CREATE TABLE `pluggy_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itemId` varchar(255) NOT NULL,
	`institutionId` varchar(255),
	`institutionName` varchar(255),
	`status` varchar(50) NOT NULL DEFAULT 'ACTIVE',
	`syncStatus` varchar(50) NOT NULL DEFAULT 'PENDING',
	`lastSyncAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `pluggy_items_id` PRIMARY KEY(`id`),
	CONSTRAINT `pluggy_items_itemId_unique` UNIQUE(`itemId`)
);
--> statement-breakpoint
CREATE TABLE `pluggy_transactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`accountId` int NOT NULL,
	`transactionId` varchar(255) NOT NULL,
	`description` text,
	`amount` int NOT NULL,
	`type` varchar(50) NOT NULL,
	`category` varchar(100),
	`date` timestamp NOT NULL,
	`status` varchar(50) NOT NULL DEFAULT 'POSTED',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `pluggy_transactions_id` PRIMARY KEY(`id`),
	CONSTRAINT `pluggy_transactions_transactionId_unique` UNIQUE(`transactionId`)
);
--> statement-breakpoint
ALTER TABLE `pluggy_accounts` ADD CONSTRAINT `pluggy_accounts_itemId_pluggy_items_id_fk` FOREIGN KEY (`itemId`) REFERENCES `pluggy_items`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `pluggy_items` ADD CONSTRAINT `pluggy_items_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `pluggy_transactions` ADD CONSTRAINT `pluggy_transactions_accountId_pluggy_accounts_id_fk` FOREIGN KEY (`accountId`) REFERENCES `pluggy_accounts`(`id`) ON DELETE cascade ON UPDATE no action;