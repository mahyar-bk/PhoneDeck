using System;
using System.IO;
using System.Drawing;
using System.Diagnostics;
using System.Windows.Forms;
using System.Threading;
using System.Runtime.InteropServices;
using Microsoft.Win32;

class PhoneDeck:Form {
 [DllImport("user32.dll")] static extern bool RegisterHotKey(IntPtr h,int id,uint mods,uint key);
 [DllImport("user32.dll")] static extern bool UnregisterHotKey(IntPtr h,int id);
 Process host;
 NotifyIcon tray;
 bool exiting;
 static string Browser(){
  foreach(string path in new[]{Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86)})
   foreach(string file in new[]{@"Google\Chrome\Application\chrome.exe",@"Microsoft\Edge\Application\msedge.exe"}){
    string exe=Path.Combine(path,file);
    if(File.Exists(exe))return exe;
   }
  throw new Exception("Please install Microsoft Edge or Google Chrome.");
 }
 void Signal(string cmd){
  try{if(host!=null&&!host.HasExited)host.StandardInput.WriteLine(cmd);}catch{}
 }
 void Session(object s,SessionSwitchEventArgs e){if(e.Reason==SessionSwitchReason.SessionLock)Signal("DROP");}
 void Power(object s,PowerModeChangedEventArgs e){if(e.Mode==PowerModes.Suspend)Signal("DROP");}
 protected override void WndProc(ref Message msg){
  if(msg.Msg==0x312){Signal("DROP");}
  base.WndProc(ref msg);
 }
 void Quit(){
  if(exiting)return;
  exiting=true;
  Signal("EXIT");
  if(tray!=null){tray.Visible=false;tray.Dispose();}
  UnregisterHotKey(Handle,1);
  Application.ExitThread();
 }
 void Launch(){
  var browser=Browser();
  var folder=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"runtime");
  var userdir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),@"PhoneDeck\Window");
  var info=new ProcessStartInfo(Path.Combine(folder,"node.exe"),"studio.cjs");
  info.WorkingDirectory=folder;info.UseShellExecute=false;info.CreateNoWindow=true;
  info.RedirectStandardInput=true;info.RedirectStandardOutput=true;info.RedirectStandardError=true;
  info.EnvironmentVariables["PHONEDECK_LAUNCHER"]="1";
  host=Process.Start(info);
  host.StandardInput.AutoFlush=true;
  var url=host.StandardOutput.ReadLine();
  if(url==null||!url.StartsWith("http://127.0.0.1:"))throw new Exception("PhoneDeck could not start. Extract the entire ZIP before opening PhoneDeck.exe.\n"+host.StandardError.ReadLine());
  var icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  tray=new NotifyIcon{Icon=icon,Text="PhoneDeck",Visible=true};
  var menu=new ContextMenuStrip();
  menu.Items.Add("Open in default browser",null,(s,e)=>{try{Process.Start(url);}catch(Exception err){MessageBox.Show(err.Message,"PhoneDeck");}});
  menu.Items.Add("Disconnect phone",null,(s,e)=>Signal("DROP"));
  menu.Items.Add("Quit PhoneDeck",null,(s,e)=>Quit());
  tray.ContextMenuStrip=menu;
  if(!RegisterHotKey(Handle,1,7,0x7B))tray.ShowBalloonTip(4000,"PhoneDeck","Emergency shortcut unavailable. Use the tray menu to disconnect.",ToolTipIcon.Warning);
  SystemEvents.SessionSwitch+=Session;
  SystemEvents.PowerModeChanged+=Power;
  ThreadPool.QueueUserWorkItem(_=>{try{string line;while((line=host.StandardOutput.ReadLine())!=null){if(line=="PAIR"&&!exiting)tray.ShowBalloonTip(4000,"PhoneDeck","Compare the pairing code in the PhoneDeck window.",ToolTipIcon.Info);}}catch{}});

  host.BeginErrorReadLine();
  var timer=new System.Windows.Forms.Timer{Interval=800};
  timer.Tick+=(s,e)=>{if(host.HasExited)Quit();};timer.Start();
  Process.Start(new ProcessStartInfo(browser,"--app="+url+" --window-size=1380,900 --no-first-run --no-default-browser-check --user-data-dir=\""+userdir+"\""){UseShellExecute=false});
 }
 [STAThread] static void Main(){
  bool unique;
  using(var token=new Mutex(true,@"Local\PhoneDeck-Host-v1",out unique)){
   if(!unique){MessageBox.Show("PhoneDeck is already open. Check your taskbar or tray.","PhoneDeck");return;}
   Application.EnableVisualStyles();
   using(var window=new PhoneDeck()){
    try{window.Launch();Application.Run();}
    catch(Exception e){MessageBox.Show(e.Message,"PhoneDeck");}
    finally{window.Quit();}
   }
  }
 }
}
