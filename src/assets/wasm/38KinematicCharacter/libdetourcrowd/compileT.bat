call em++^
 src/DetourCrowd.cpp^
 src/DetourLocalBoundary.cpp^
 src/DetourObstacleAvoidance.cpp^
 src/DetourPathCorridor.cpp^
 src/DetourPathQueue.cpp^
 src/DetourProximityGrid.cpp^
 -I "./include"^
 -I "../libdetour/include"^
 -c -pthread -std=c++17 -O3^
 && call emar rcs^
 libdetourcrowdT.a^
 DetourCrowd.o^
 DetourLocalBoundary.o^
 DetourObstacleAvoidance.o^
 DetourPathCorridor.o^
 DetourPathQueue.o^
 DetourProximityGrid.o^
 && copy "libdetourcrowdT.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q libdetourcrowdT.a^
 && exit