call em++^
 src/DetourTileCache.cpp^
 src/DetourTileCacheBuilder.cpp^
 -I "./include"^
 -I "../libdetour/include"^
 -c -pthread -std=c++17 -O3^
 && call emar rcs^
 libdetourtilecacheT.a^
 DetourTileCache.o^
 DetourTileCacheBuilder.o^
 && copy "libdetourtilecacheT.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q libdetourtilecacheT.a^
 && exit