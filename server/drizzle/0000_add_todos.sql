CREATE TABLE "todos" (
	"id" serial PRIMARY KEY NOT NULL,
	"task" varchar(255) NOT NULL,
	"is_completed" boolean DEFAULT false NOT NULL
);
