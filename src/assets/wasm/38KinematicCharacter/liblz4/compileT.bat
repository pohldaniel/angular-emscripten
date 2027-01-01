call emcc^
 src/lz4.c^
 src/lz4frame.c^
 src/lz4hc.c^
 src/xxhash.c^
 -I "./include"^
 -c -pthread -std=c11 -Wall -Wextra -Wpedantic -O3^
 && call emar rcs^
 liblz4T.a^
 lz4.o^
 lz4frame.o^
 lz4hc.o^
 xxhash.o^
 && copy "liblz4T.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q liblz4T.a^
 && exit