import AppKit
// swift tools/sheet.swift out.jpg cols x y w h file...   crop each picture and tile
let a = CommandLine.arguments, cols = Int(a[2])!, r = a[3...6].map{Double($0)!}, files = Array(a[7...]), rows = (files.count+cols-1)/cols
let W = Int(r[2])*cols, H = Int(r[3])*rows
let rep = NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:W,pixelsHigh:H,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
NSGraphicsContext.saveGraphicsState(); let g = NSGraphicsContext(bitmapImageRep:rep)!; NSGraphicsContext.current = g
for (i,f) in files.enumerated(){ guard let im = NSBitmapImageRep(data:try! Data(contentsOf:URL(fileURLWithPath:f)))?.cgImage else{continue}
 let c = im.cropping(to:CGRect(x:r[0],y:r[1],width:r[2],height:r[3]))!
 g.cgContext.draw(c,in:CGRect(x:Double(i%cols)*r[2],y:Double(rows-1-i/cols)*r[3],width:Double(c.width),height:Double(c.height))) }
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using:.jpeg,properties:[.compressionFactor:0.9])!.write(to:URL(fileURLWithPath:a[1]))
