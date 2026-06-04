// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CapacitorLiveActivities",
    platforms: [.iOS(.v13)],
    products: [
        .library(
            name: "CapacitorLiveActivities",
            targets: ["CapacitorLiveActivities"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "8.0.0")
    ],
    targets: [
        .target(
            name: "CapacitorLiveActivities",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-swift-pm")
            ],
            path: "ios/Plugin"
        )
    ]
)
