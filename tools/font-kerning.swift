import CoreText
import Foundation
// Kerning-Paare der App-Schriften: Breite des Paares minus Einzelbreiten, in 1/1000 em
let dir = CommandLine.arguments[1]
let chars = Array("ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜabcdefghijklmnopqrstuvwxyzäöüß0123456789 .,;:!?()[]{}/+−-–=<>„“”’'\"%|·→×²³")
var out: [String: [String: Int]] = [:]
for (key, file) in [("regular","Inter-Regular"),("medium","Inter-Medium"),("semibold","Inter-SemiBold"),("bold","Inter-Bold"),("display","InterDisplay-Bold")] {
    let data = NSData(contentsOfFile: "\(dir)/\(file).ttf")!
    let desc = CTFontManagerCreateFontDescriptorFromData(data)!
    let font = CTFontCreateWithFontDescriptor(desc, 1000, nil)
    func width(_ s: String) -> Double { CTLineGetTypographicBounds(CTLineCreateWithAttributedString(NSAttributedString(string: s, attributes: [NSAttributedString.Key(kCTFontAttributeName as String): font])), nil, nil, nil) }
    let single = Dictionary(uniqueKeysWithValues: chars.map { ($0, width(String($0))) })
    var pairs: [String: Int] = [:]
    for a in chars { for b in chars {
        let d = Int((width(String(a) + String(b)) - single[a]! - single[b]!).rounded())
        if abs(d) >= 3 { pairs[String([a, b])] = d }
    } }
    out[key] = pairs
    FileHandle.standardError.write("\(key) \(pairs.count)\n".data(using: .utf8)!)
}
FileHandle.standardOutput.write(try! JSONSerialization.data(withJSONObject: out, options: [.sortedKeys, .withoutEscapingSlashes]))
