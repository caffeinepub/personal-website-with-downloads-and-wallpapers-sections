import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

actor {
  type Download = {
    id : Nat;
    title : Text;
    description : Text;
    createdAt : Time.Time;
    url : Text;
  };

  type Wallpaper = {
    id : Nat;
    title : Text;
    description : Text;
    createdAt : Time.Time;
    url : Text;
  };

  let downloads : [Download] = [
    {
      id = 1;
      title = "Official ICP Logo";
      description = "High-resolution Internet Computer logo in various formats.";
      createdAt = 1_682_304_800_000; // Example timestamp
      url = "https://internetcomputer.org/assets/icp-logo.zip";
    },
    {
      id = 2;
      title = "IC Brand Guidelines";
      description = "Comprehensive brand guideline PDF for the Internet Computer.";
      createdAt = 1_682_391_200_000; // Example timestamp
      url = "https://internetcomputer.org/assets/icp-brand-guidelines.pdf";
    },
  ];

  let wallpapers : [Wallpaper] = [
    {
      id = 1;
      title = "Galaxy Theme";
      description = "A stunning galaxy-themed wallpaper for your desktop.";
      createdAt = 1_682_395_200_000; // Example timestamp
      url = "https://internetcomputer.org/assets/wallpapers/galaxy.png";
    },
    {
      id = 2;
      title = "Minimalist IC Logo";
      description = "Clean and minimalistic IC logo wallpaper.";
      createdAt = 1_682_400_800_000; // Example timestamp
      url = "https://internetcomputer.org/assets/wallpapers/minimalistic_ic_logo.png";
    },
  ];

  public query ({ caller }) func getAllDownloads() : async [Download] {
    downloads;
  };

  public query ({ caller }) func getOldestDownloads() : async [Download] {
    downloads.sort(
      func(a, b) {
        if (a.createdAt < b.createdAt) { return #less };
        #greater;
      }
    );
  };

  public query ({ caller }) func getWallpapers() : async [Wallpaper] {
    wallpapers;
  };

  public query ({ caller }) func getNewestWallpapers() : async [Wallpaper] {
    wallpapers.sort(
      func(a, b) {
        if (a.createdAt > b.createdAt) { return #less };
        #greater;
      }
    );
  };

  public query ({ caller }) func findDownloadById(id : Nat) : async Download {
    switch (
      downloads.find(
        func(download) {
          download.id == id;
        }
      )
    ) {
      case (null) {
        Runtime.trap("Download not found");
      };
      case (?download) {
        download;
      };
    };
  };

  public query ({ caller }) func findWallpapersById(id : Nat) : async Wallpaper {
    switch (
      wallpapers.find(
        func(wallpaper) {
          wallpaper.id == id;
        }
      )
    ) {
      case (null) {
        Runtime.trap("Wallpaper not found");
      };
      case (?wallpaper) {
        wallpaper;
      };
    };
  };
};
