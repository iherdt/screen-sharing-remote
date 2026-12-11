import Foundation
import Perception
#if os(iOS)
import UIKit
#endif

@Perceptible
final class AppSettings {
    static let shared = AppSettings()

    private enum Key {
        static let showsDebugInfo = "showsDebugInfo"
        static let cursorStyle = "cursorStyle"
        static let pinchZooms = "pinchZooms"
        static let oneFingerScrolls = "oneFingerScrolls"
        static let tapClicksAtPointer = "tapClicksAtPointer"
        static let pictureFillsScreen = "pictureFillsScreen"
        static let computerLayout = "computerLayout"
        static let computerOrder = "computerOrder"
        static let seenTutorials = "seenTutorials"
    }

    var showsDebugInfo: Bool {
        didSet { store.set(showsDebugInfo, for: Key.showsDebugInfo) }
    }

    var cursorStyle: CursorStyle {
        didSet { store.set(cursorStyle, for: Key.cursorStyle) }
    }

    #if os(iOS)
    var pinchZooms: Bool {
        didSet { store.set(pinchZooms, for: Key.pinchZooms) }
    }

    /// A one-finger swipe scrolls, as on iPhone. Off: one finger moves the
    /// pointer like a trackpad and scrolling takes two fingers.
    var oneFingerScrolls: Bool {
        didSet {
            store.set(oneFingerScrolls, for: Key.oneFingerScrolls)
            if oneFingerScrolls, tapClicksAtPointer { tapClicksAtPointer = false }
        }
    }

    /// A tap clicks where the pointer is, as on a trackpad, instead of where
    /// the finger touches. One-finger scrolling moves the pointer under the
    /// finger on every touch, so only one of the two can be on.
    var tapClicksAtPointer: Bool {
        didSet {
            store.set(tapClicksAtPointer, for: Key.tapClicksAtPointer)
            if tapClicksAtPointer, oneFingerScrolls { oneFingerScrolls = false }
        }
    }

    /// The one switch between the two ways to use a session. Trackpad mode:
    /// one finger moves the pointer and a tap clicks where it is. Off is
    /// touch mode: one finger scrolls and a tap clicks where it lands.
    var usesTrackpadMode: Bool {
        get { tapClicksAtPointer && !oneFingerScrolls }
        set {
            if newValue {
                tapClicksAtPointer = true
            } else {
                oneFingerScrolls = true
            }
        }
    }

    var pictureFillsScreen: Bool {
        didSet { store.set(pictureFillsScreen, for: Key.pictureFillsScreen) }
    }

    static var offersFullScreen: Bool {
        switch UIDevice.current.userInterfaceIdiom {
        case .phone:
            return true
        case .pad:
            guard #available(iOS 26, *) else { return DisplayShape.describesDevice }
            return true
        default:
            return false
        }
    }
    #endif

    var computerLayout: ComputerLayout {
        didSet { store.set(computerLayout, for: Key.computerLayout) }
    }

    var computerOrder: [UUID] {
        didSet { store.set(computerOrder, for: Key.computerOrder) }
    }

    var seenTutorials: Set<SessionTutorial> {
        didSet { store.set(seenTutorials, for: Key.seenTutorials) }
    }

    private let store = PreferenceStore.shared

    init() {
        showsDebugInfo = store.value(Bool.self, for: Key.showsDebugInfo) ?? false
        cursorStyle = store.value(CursorStyle.self, for: Key.cursorStyle) ?? .system
        #if os(iOS)
        pinchZooms = store.value(Bool.self, for: Key.pinchZooms) ?? (UIDevice.current.userInterfaceIdiom == .phone)
        oneFingerScrolls = store.value(Bool.self, for: Key.oneFingerScrolls) ?? true
        tapClicksAtPointer = store.value(Bool.self, for: Key.tapClicksAtPointer) ?? false
        pictureFillsScreen = store.value(Bool.self, for: Key.pictureFillsScreen) ?? true
        #endif
        computerLayout = store.value(ComputerLayout.self, for: Key.computerLayout) ?? .grid
        computerOrder = store.value([UUID].self, for: Key.computerOrder) ?? []
        seenTutorials = store.value(Set<SessionTutorial>.self, for: Key.seenTutorials) ?? []
    }
}

enum CursorStyle: Codable, Hashable {
    case system
    case remote
    case theme(String)
}

enum ComputerLayout: String, Codable {
    case grid
    case list
}
