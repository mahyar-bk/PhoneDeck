using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Globalization;
using System.Threading;
using System.Text;
using System.Web.Script.Serialization;
using Windows.Foundation;
using Windows.Media;
using Windows.Media.Control;
using Windows.Storage.Streams;

class Media {
    static JavaScriptSerializer json = new JavaScriptSerializer();
    static string lastKey = "";
    static int revision;
    static bool needCover;

    static T Wait<T>(IAsyncOperation<T> operation) {
        for(int i=0; i<250 && operation.Status==AsyncStatus.Started; i++) Thread.Sleep(10);
        if(operation.Status==AsyncStatus.Started) { operation.Cancel(); throw new TimeoutException(); }
        return operation.GetResults();
    }
    static string Cover(IRandomAccessStreamReference reference) {
        if(reference == null) return "";
        try {
            using(var stream = Wait(reference.OpenReadAsync())) {
                if(stream.Size==0 || stream.Size>12000000) return "";
                using(var reader = new DataReader(stream.GetInputStreamAt(0))) {
                    var op = reader.LoadAsync((uint)stream.Size);
                    for(int i=0; i<150 && op.Status==AsyncStatus.Started; i++) Thread.Sleep(10);
                    if(op.Status!=AsyncStatus.Completed) return "";
                    byte[] bytes = new byte[op.GetResults()];
                    reader.ReadBytes(bytes);
                    using(var input=new MemoryStream(bytes))
                    using(var image=Image.FromStream(input)) {
                        double ratio=Math.Min(1,420.0/Math.Max(image.Width,image.Height));
                        using(var small=new Bitmap(image,Math.Max(1,(int)(image.Width*ratio)),Math.Max(1,(int)(image.Height*ratio))))
                        using(var output=new MemoryStream()) {
                            small.Save(output,ImageFormat.Jpeg);
                            return Convert.ToBase64String(output.ToArray());
                        }
                    }
                }
            }
        } catch { return ""; }
    }
    static double Sec(TimeSpan value) {return value.TotalSeconds;}
    static object Sample(GlobalSystemMediaTransportControlsSessionManager manager, string request) {
        var session=manager.GetCurrentSession();
        if(session==null) { lastKey=""; return new {idle=true}; }
        var media=Wait(session.TryGetMediaPropertiesAsync());
        var info=session.GetPlaybackInfo();
        var time=session.GetTimelineProperties();
        bool playing=info.PlaybackStatus==GlobalSystemMediaTransportControlsSessionPlaybackStatus.Playing;
        double start=Sec(time.StartTime), end=Sec(time.EndTime);
        double length=Math.Max(0,end-start);
        double min=Math.Max(start,Sec(time.MinSeekTime)), max=Math.Min(end,Sec(time.MaxSeekTime));
        if(max<=min){min=start;max=end;}
        bool seekable=info.Controls.IsPlaybackPositionEnabled && length>0 && max>min;
        double position=Sec(time.Position);
        double elapsed=(DateTimeOffset.UtcNow-time.LastUpdatedTime).TotalSeconds;
        if(playing && elapsed>0 && elapsed<86400) position+=elapsed*(info.PlaybackRate??1);
        string source=session.SourceAppUserModelId;
        string key=String.Join("\n",source,media.Title,media.Artist,media.AlbumTitle,Math.Round(length).ToString());
        bool changed=key!=lastKey;
        if(changed) {revision++; needCover=true;}
        bool rejected=false;
        if(request!="poll") {
            string[] parts=request.Split(' ');
            double seconds;
            if(parts.Length==3 && parts[0]=="seek" && parts[1]==revision.ToString() && seekable &&
                Double.TryParse(parts[2],NumberStyles.Float,CultureInfo.InvariantCulture,out seconds) &&
                !Double.IsNaN(seconds) && !Double.IsInfinity(seconds)) {
                double target=Math.Max(min, Math.Min(max, start+seconds));
                if(Wait(session.TryChangePlaybackPositionAsync(TimeSpan.FromSeconds(target).Ticks))) position=target;
                else rejected=true;
            } else rejected=true;
        }
        lastKey=key;
        string cover = changed ? "" : null;
        if(needCover && media.Thumbnail!=null) {
            cover=Cover(media.Thumbnail);
            needCover=false;
        }
        return new {revision,source,title=media.Title,artist=media.Artist,album=media.AlbumTitle,
            subtitle=media.Subtitle,video=media.PlaybackType==MediaPlaybackType.Video,playing,seekable,
            position=Math.Max(0,Math.Min(length,position-start)),duration=length,
            cover,rejected};
    }
    static void Main() {
        Console.OutputEncoding=new UTF8Encoding(false);
        GlobalSystemMediaTransportControlsSessionManager manager=null;
        string line;
        while((line=Console.ReadLine())!=null) {
            try {
                if(manager==null) manager=Wait(GlobalSystemMediaTransportControlsSessionManager.RequestAsync());
                Console.WriteLine(json.Serialize(Sample(manager,line)));
            } catch(Exception) {
                manager=null; lastKey="";
                Console.WriteLine("{\"unavailable\":true}");
            }
        }
    }
}
