from pathlib import Path

def remove_filename_prefix(folder_path, prefix_to_remove):
    # Convert the string path to a Path object
    dir_path = Path(folder_path)
    
    # Verify if the folder path exists
    if not dir_path.is_dir():
        print(f"Error: The directory '{folder_path}' does not exist.")
        return

    renamed_count = 0

    # Iterate through all files in the directory
    for file_path in dir_path.iterdir():
        # Make sure we are only modifying files (skipping subfolders)
        if file_path.is_file():
            old_name = file_path.name
            
            # Check if the filename starts with the target prefix
            if old_name.startswith(prefix_to_remove):
                # Remove the prefix from the name
                new_name = old_name[len(prefix_to_remove):]
                
                # Strip any leftover accidental whitespace from the beginning
                new_name = new_name.lstrip()
                
                # Define the new full path destination
                new_file_path = dir_path / new_name
                
                # Rename the file
                file_path.rename(new_file_path)
                print(f"Renamed: '{old_name}' -> '{new_name}'")
                renamed_count += 1
                
    print(f"\nTask completed successfully! Total files renamed: {renamed_count}")

# --- HOW TO RUN IT ---
# Replace this with the actual path to your video folder
TARGET_FOLDER = r"V:\Kurukshettra" 

# Replace this with the common starting text you want to delete
PREFIX = "Kurukshetra.The.Great.War.of.Mahabharata."                  

remove_filename_prefix(TARGET_FOLDER, PREFIX)
