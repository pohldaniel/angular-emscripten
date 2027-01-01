call em++^
 src/Recast.cpp^
 src/RecastAlloc.cpp^
 src/RecastArea.cpp^
 src/RecastAssert.cpp^
 src/RecastContour.cpp^
 src/RecastFilter.cpp^
 src/RecastLayers.cpp^
 src/RecastMesh.cpp^
 src/RecastMeshDetail.cpp^
 src/RecastRasterization.cpp^
 src/RecastRegion.cpp^
 -I "./include"^
 -c -std=c++17 -O3^
 && call emar rcs^
 librecast.a^
 Recast.o^
 RecastAlloc.o^
 RecastArea.o^
 RecastAssert.o^
 RecastContour.o^
 RecastFilter.o^
 RecastLayers.o^
 RecastMesh.o^
 RecastMeshDetail.o^
 RecastRasterization.o^
 RecastRegion.o^
 && copy "librecast.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q librecast.a^
 && exit