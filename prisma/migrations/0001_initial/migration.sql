-- CreateTable
CREATE TABLE "Room" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "collection" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Room_key_key" ON "Room"("key");
