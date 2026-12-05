CREATE TABLE `Room` (
	`id` text PRIMARY KEY NOT NULL,
	`key` text NOT NULL,
	`title` text NOT NULL,
	`collection` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `Room_key_unique` ON `Room` (`key`);