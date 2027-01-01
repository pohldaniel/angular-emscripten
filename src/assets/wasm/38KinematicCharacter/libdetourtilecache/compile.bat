call em++^
 src/DetourTileCache.cpp^
 src/DetourTileCacheBuilder.cpp^
 -I "./include"^
 -I "../libdetour/include"^
 -c -std=c++17 -O3^
 && call emar rcs^
 libdetourtilecache.a^
 DetourTileCache.o^
 DetourTileCacheBuilder.o^
 && copy "libdetourtilecache.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q libdetourtilecache.a^
 && exit