call em++^
 src/DetourCrowd.cpp^
 src/DetourLocalBoundary.cpp^
 src/DetourObstacleAvoidance.cpp^
 src/DetourPathCorridor.cpp^
 src/DetourPathQueue.cpp^
 src/DetourProximityGrid.cpp^
 -I "./include"^
 -I "../libdetour/include"^
 -c -std=c++17 -O3^
 && call emar rcs^
 libdetourcrowd.a^
 DetourCrowd.o^
 DetourLocalBoundary.o^
 DetourObstacleAvoidance.o^
 DetourPathCorridor.o^
 DetourPathQueue.o^
 DetourProximityGrid.o^
 && copy "libdetourcrowd.a" "..\..\lib\"^
 && DEL /Q *.o^
 && DEL /Q libdetourcrowd.a^
 && exit