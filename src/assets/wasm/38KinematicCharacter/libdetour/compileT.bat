call em++^
 src/DetourAlloc.cpp^
 src/DetourAssert.cpp^
 src/DetourCommon.cpp^
 src/DetourNavMesh.cpp^
 src/DetourNavMeshBuilder.cpp^
 src/DetourNavMeshQuery.cpp^
 src/DetourNode.cpp^
 -I "./include"^
 -c -pthread -std=c++17 -O3^
 && call emar rcs^
 libdetourT.a^
 DetourAlloc.o^
 DetourAssert.o^
 DetourCommon.o^
 DetourNavMesh.o^
 DetourNavMeshBuilder.o^
 DetourNavMeshQuery.o^
 DetourNode.o^
 && copy "libdetourT.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q libdetourT.a^
 && exit