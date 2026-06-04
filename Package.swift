// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CiabosoftwaresolutionsCapacitorLiveActivities",
    platforms: [.iOS(.v13)],
    products: [
        .library(
            name: "CiabosoftwaresolutionsCapacitorLiveActivities",
            targets: ["CiabosoftwaresolutionsCapacitorLiveActivities"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "8.0.0")
    ],
    targets: [
        .target(
            name: "CiabosoftwaresolutionsCapacitorLiveActivities",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-swift-pm"),
                .product(name: "Cordova", package: "capacitor-swift-pm")
            ],
            path: "ios/Plugin",
            // Exclude the .m file — SPM does not support mixed ObjC/Swift targets.
            // CAPBridgedPlugin protocol handles registration without the .m bridge.
            exclude: ["LiveActivitiesPlugin.m"]
        )
    ]
)
