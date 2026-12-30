import Foundation
import CoreGraphics
import CoreText
import CoreVideo
import Vision

enum Ocr {
    static func configure(_ request: VNRecognizeTextRequest) {
        request.recognitionLevel = .fast
        request.usesLanguageCorrection = false
        request.recognitionLanguages = ["en-US"]
    }

    /// The first recognition in a process is slow. The capture reads each frame before it gives the frame back, and with
    /// queueDepth 3 the stream delivers nothing while three frames wait. So a run reads one drawn word before t0.
    /// The word matters: on an empty image Vision may stop before it loads the recognizer. Returns what it read.
    @discardableResult
    static func warmUp() -> [String] {
        let width = 1600, height = 200
        var made: CVPixelBuffer?
        let attributes = [kCVPixelBufferIOSurfacePropertiesKey: [:] as CFDictionary] as CFDictionary
        guard CVPixelBufferCreate(nil, width, height, kCVPixelFormatType_32BGRA, attributes, &made) == kCVReturnSuccess,
              let buffer = made else { return [] }
        CVPixelBufferLockBaseAddress(buffer, [])
        let context = CGContext(data: CVPixelBufferGetBaseAddress(buffer), width: width, height: height,
                                bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(buffer),
                                space: CGColorSpaceCreateDeviceRGB(),
                                bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue
                                    | CGBitmapInfo.byteOrder32Little.rawValue)
        if let context {
            context.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
            context.fill(CGRect(x: 0, y: 0, width: width, height: height))
            let word = NSAttributedString(string: "warm up", attributes: [
                NSAttributedString.Key(kCTFontAttributeName as String): CTFontCreateWithName("Helvetica" as CFString, 40, nil),
                NSAttributedString.Key(kCTForegroundColorAttributeName as String): CGColor(red: 0, green: 0, blue: 0, alpha: 1),
            ])
            context.textPosition = CGPoint(x: 80, y: 80)
            CTLineDraw(CTLineCreateWithAttributedString(word), context)
        }
        CVPixelBufferUnlockBaseAddress(buffer, [])
        return lines(in: buffer, region: CGRect(x: 0, y: 0, width: 1, height: 1))
    }

    static func lines(in image: CGImage, region: CGRect? = nil) -> [String] {
        let request = VNRecognizeTextRequest()
        configure(request)
        if let region {
            request.regionOfInterest = region
        }
        let handler = VNImageRequestHandler(cgImage: image, orientation: .up, options: [:])
        do {
            try handler.perform([request])
        } catch {
            return []
        }
        return (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }
    }

    static func lines(in pixelBuffer: CVPixelBuffer, region: CGRect?) -> [String] {
        let request = VNRecognizeTextRequest()
        configure(request)
        if let region {
            request.regionOfInterest = region
        }
        let handler = VNImageRequestHandler(cvPixelBuffer: pixelBuffer, orientation: .up, options: [:])
        do {
            try handler.perform([request])
        } catch {
            return []
        }
        return (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }
    }

    static func linesInImageFile(_ path: String, region: CGRect?) throws -> [String] {
        let data = try requireFile(path)
        guard let source = CGImageSourceCreateWithData(data as CFData, nil),
              let image = CGImageSourceCreateImageAtIndex(source, 0, nil) else {
            throw NativeError.badArguments("not a readable image: \(path)")
        }
        return lines(in: image, region: region)
    }
}
