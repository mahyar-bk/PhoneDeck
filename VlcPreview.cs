// Capture the visible VLC 3 video viewport only. Never sample desktop pixels.
using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.WindowsRuntime;
using System.Text;
using System.Threading;
using Windows.Graphics.Capture;
using Windows.Graphics.DirectX;
using Windows.Graphics.DirectX.Direct3D11;
using Windows.Graphics.Imaging;
using Windows.Storage.Streams;

class VlcPreview {
    [StructLayout(LayoutKind.Sequential)] struct Rect {
        public int left, top, right, bottom;
        public int Width { get {return right-left;} }
        public int Height { get {return bottom-top;} }
    }
    delegate bool Visit(IntPtr window,IntPtr data);
    [DllImport("user32.dll")] static extern bool EnumWindows(Visit callback,IntPtr data);
    [DllImport("user32.dll")] static extern bool EnumChildWindows(IntPtr root,Visit callback,IntPtr data);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool IsIconic(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr hwnd,out Rect rect);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr hwnd,out int pid);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int GetClassName(IntPtr hwnd,StringBuilder name,int length);
    [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr hwnd,int flag);
    [DllImport("user32.dll")] static extern bool SetProcessDpiAwarenessContext(IntPtr context);
    [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr hwnd,int attr,out Rect rect,int size);
    [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr hwnd,int attr,out int value,int size);

    static int Pid(IntPtr window) {
        int pid; GetWindowThreadProcessId(window,out pid); return pid;
    }
    static bool Output(IntPtr window) {
        var name=new StringBuilder(128);
        GetClassName(window,name,name.Capacity);
        return name.ToString().StartsWith("VLC video output ",StringComparison.Ordinal) && IsWindowVisible(window);
    }
    static bool Installed(int pid) {
        try {
            using(var process=Process.GetProcessById(pid)) {
                if(!String.Equals(process.ProcessName,"vlc",StringComparison.OrdinalIgnoreCase)) return false;
                string file=process.MainModule.FileName;
                foreach(var folder in new[]{Environment.SpecialFolder.ProgramFiles,Environment.SpecialFolder.ProgramFilesX86}) {
                    string path=Path.Combine(Environment.GetFolderPath(folder),@"VideoLAN\VLC\vlc.exe");
                    if(String.Equals(file,path,StringComparison.OrdinalIgnoreCase)) return true;
                }
            }
        } catch { }
        return false;
    }

    class Target {
        public IntPtr root,child;
        public int pid;
        public bool Bounds(out Rect outer,out Rect video) {
            outer=video=new Rect();
            int cloaked;
            return IsWindowVisible(root) && !IsIconic(root) && Output(child)
                && GetAncestor(child,2)==root && Pid(root)==pid && Pid(child)==pid
                && DwmGetWindowAttribute(root,14,out cloaked,4)==0 && cloaked==0
                && DwmGetWindowAttribute(root,9,out outer,16)==0 && GetWindowRect(child,out video)
                && video.Width>=96 && video.Height>=54 && outer.Width>0 && outer.Height>0
                && video.left>=outer.left && video.right<=outer.right
                && video.top>=outer.top && video.bottom<=outer.bottom;
        }
    }

    static Target Find() {
        Target found=null;
        int count=0;
        foreach(var process in Process.GetProcessesByName("vlc")) {
            int pid=process.Id;
            process.Dispose();
            if(!Installed(pid)) continue;
            EnumWindows(delegate(IntPtr root,IntPtr unused) {
                if(Pid(root)!=pid || !IsWindowVisible(root) || IsIconic(root)) return true;
                EnumChildWindows(root,delegate(IntPtr child,IntPtr unused2) {
                    if(!Output(child))return true;
                    Rect outer,video;
                    var item=new Target{root=root,child=child,pid=pid};
                    if(item.Bounds(out outer,out video)){found=item;count++;}
                    return true;
                },IntPtr.Zero);
                return true;
            },IntPtr.Zero);
        }
        return count==1?found:null;
    }

    [ComImport,Guid("3628E81B-3CAC-4C60-B7F4-23CE0E0C3356"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface ICaptureInterop { IntPtr CreateForWindow(IntPtr window,ref Guid iid); }

    [DllImport("d3d11.dll",PreserveSig=false)]
    static extern void D3D11CreateDevice(IntPtr adapter,int driver,IntPtr software,uint flags,
        IntPtr levels,uint count,uint version,out IntPtr device,IntPtr feature,IntPtr context);
    [DllImport("d3d11.dll",PreserveSig=false)]
    static extern void CreateDirect3D11DeviceFromDXGIDevice(IntPtr dxgi,out IntPtr device);

    static IDirect3DDevice Device() {
        IntPtr native=IntPtr.Zero, dxgi=IntPtr.Zero, device=IntPtr.Zero;
        try {
            D3D11CreateDevice(IntPtr.Zero,1,IntPtr.Zero,32,IntPtr.Zero,0,7,out native,IntPtr.Zero,IntPtr.Zero);
            var guid=new Guid("54ec77fa-1377-44e6-8c32-88fd5f44c84c");
            Marshal.ThrowExceptionForHR(Marshal.QueryInterface(native,ref guid,out dxgi));
            CreateDirect3D11DeviceFromDXGIDevice(dxgi,out device);
            return (IDirect3DDevice)Marshal.GetObjectForIUnknown(device);
        } finally {
            if(native!=IntPtr.Zero) Marshal.Release(native);
            if(dxgi!=IntPtr.Zero) Marshal.Release(dxgi);
            if(device!=IntPtr.Zero) Marshal.Release(device);
        }
    }

    static GraphicsCaptureItem Item(IntPtr hwnd) {
        var factory=(ICaptureInterop)WindowsRuntimeMarshal.GetActivationFactory(typeof(GraphicsCaptureItem));
        var guid=new Guid("79C3F95B-31F7-4EC2-A464-632EF5D30760");
        IntPtr item=factory.CreateForWindow(hwnd,ref guid);
        try { return (GraphicsCaptureItem)Marshal.GetObjectForIUnknown(item); }
        finally { Marshal.Release(item); }
    }

    static string Encode(Bitmap image,Rectangle area) {
        double scale=Math.Min(1,Math.Min(640.0/area.Width,400.0/area.Height));
        for(int pass=0;pass<3;pass++,scale*=0.7) {
            using(var scaled=new Bitmap(Math.Max(1,(int)(area.Width*scale)),Math.Max(1,(int)(area.Height*scale))))
            using(var graphics=Graphics.FromImage(scaled))
            using(var output=new MemoryStream()) {
                graphics.DrawImage(image,new Rectangle(0,0,scaled.Width,scaled.Height),area,GraphicsUnit.Pixel);
                scaled.Save(output,ImageFormat.Jpeg);
                if(output.Length<81000)return Convert.ToBase64String(output.ToArray());
            }
        }
        return "skip";
    }

    class Session:IDisposable {
        public Target target;
        IDirect3DDevice device;
        Direct3D11CaptureFramePool pool;
        GraphicsCaptureSession capture;
        GraphicsCaptureItem item;
        byte[] pixels;
        Windows.Storage.Streams.Buffer buffer;
        public void Open(Target selected) {
            if(!GraphicsCaptureSession.IsSupported())throw new NotSupportedException();
            target=selected;
            item=Item(selected.root);
            device=Device();
            pool=Direct3D11CaptureFramePool.CreateFreeThreaded(device,DirectXPixelFormat.B8G8R8A8UIntNormalized,2,item.Size);
            capture=pool.CreateCaptureSession(item);
            capture.StartCapture();
        }
        public string Read() {
            Rect bounds,video;
            if(!target.Bounds(out bounds,out video))return "wait";
            using(var frame=pool.TryGetNextFrame()) {
                if(frame==null)return "skip";
                int w=frame.ContentSize.Width,h=frame.ContentSize.Height;
                if(w!=bounds.Width || h!=bounds.Height || w>8192 || h>8192 || (long)w*h>17000000)return "resize";
                var op=SoftwareBitmap.CreateCopyFromSurfaceAsync(frame.Surface);
                for(int n=0;n<200 && op.Status==Windows.Foundation.AsyncStatus.Started;n++)Thread.Sleep(5);
                if(op.Status!=Windows.Foundation.AsyncStatus.Completed)return "error";
                using(var bitmap=op.GetResults()) {
                    if(bitmap.BitmapPixelFormat!=BitmapPixelFormat.Bgra8)return "error";
                    if(bitmap.PixelWidth!=w || bitmap.PixelHeight!=h)return "resize";
                    if(pixels==null||pixels.Length!=w*h*4)pixels=new byte[w*h*4];
                    if(buffer==null || buffer.Capacity!=pixels.Length) buffer=new Windows.Storage.Streams.Buffer((uint)pixels.Length);
                    bitmap.CopyToBuffer(buffer);
                    using(var reader=DataReader.FromBuffer(buffer))reader.ReadBytes(pixels);
                    var handle=GCHandle.Alloc(pixels,GCHandleType.Pinned);
                    try {
                        using(var image=new Bitmap(w,h,4*w,PixelFormat.Format32bppRgb,handle.AddrOfPinnedObject())) {
                            var area=new Rectangle(video.left-bounds.left,video.top-bounds.top,video.Width,video.Height);
                            var result=Encode(image,area);
                            Rect check,child;
                            return target.Bounds(out check,out child)&&bounds.Equals(check)&&video.Equals(child)?result:"wait";
                        }
                    } finally { handle.Free(); }
                }
            }
        }
        public void Dispose() {
            if(capture!=null)capture.Dispose();
            if(pool!=null)pool.Dispose();
            if(device!=null)device.Dispose();
        }
    }
    [MTAThread] static void Main(string[] args) {
        if(args.Length==1 && args[0]=="--test"){
            using(var bmp=new Bitmap(800,600))
            using(var g=Graphics.FromImage(bmp)) {
                g.Clear(Color.Red);g.FillRectangle(Brushes.Blue,80,120,640,360);
                Console.WriteLine(Encode(bmp,new Rectangle(80,120,640,360)));
            }
            return;
        }
        SetProcessDpiAwarenessContext(new IntPtr(-4));
        Session session=null;
        try {
            while(Console.ReadLine()=="frame") {
                string result="wait";
                try {
                    var next=Find();
                    if(session!=null && (next==null || next.root!=session.target.root || next.child!=session.target.child)){
                        session.Dispose();session=null;
                    }
                    if(next!=null) {
                        if(session==null){session=new Session();session.Open(next);}
                        result=session.Read();
                    }
                } catch { result="error"; }
                if(result=="error" || result=="wait" || result=="resize"){
                    if(session!=null)session.Dispose();
                    session=null;
                }
                Console.WriteLine(result);
            }
        } finally { if(session!=null)session.Dispose(); }
    }
}
