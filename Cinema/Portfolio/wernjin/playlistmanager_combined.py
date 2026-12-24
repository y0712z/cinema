# import modules for file handling and text formatting
import os
import unicodedata

# Keep data files in the same folder as this Python file.
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Constants for file names and delimiter
SONGS_FILE = "songs.txt"
PLAYLISTS_FILE = "playlists.txt"
LISTENING_FILE = "listening.txt"
DELIMITER = "|"

# ====== UI helpers (drawing to improve UI) ======
WIDTH = 60  # overall width of the screen

# Print a centred title with double lines on both sides
def section_header(title):
    print()
    text = f" {title.upper()} "
    gap = max(0, WIDTH - display_width(text))
    left = gap // 2
    print("═" * left + text + "═" * (gap - left))
    print()

# Draw a box with a title, a divider line, then the given lines of text
def box(title, lines, width=None):
    if width is None:
        width = max([display_width(title)] + [display_width(l) for l in lines]) + 4
    print("╔" + "═" * (width - 2) + "╗")
    print("║" + pad(title, width - 2, "center") + "║")
    print("╟" + "─" * (width - 2) + "╢")
    for line in lines:
        print("║ " + pad(line, width - 4) + " ║")
    print("╚" + "═" * (width - 2) + "╝")

# Draw a card from a dictionary of label -> value
def info_card(title, details):
    label_w = max(display_width(k) for k in details)
    box(title, [f"{pad(k, label_w)} : {v}" for k, v in details.items()])

# Wait for the user before going back to the menu so screens don't scroll away
def pause():
    input("\nPress Enter to return to the menu...")

# How many terminal columns a string really occupies
def display_width(text):
    width = 0
    for ch in text:
        if unicodedata.combining(ch) or ch in ("\u200d", "\ufe0f"):
            continue  # accents / emoji joiners take no space
        # Wide (W) and Fullwidth (F) characters, e.g. Chinese and most emojis, take 2 columns
        width += 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1
    return width

# Replacements for ljust / rjust / center that use display width
def pad(text, width, align="left"):
    gap = max(0, width - display_width(text))
    if align == "right":
        return " " * gap + text
    if align == "center":
        left = gap // 2
        return " " * left + text + " " * (gap - left)
    return text + " " * gap

# ==================================================================
# ====== File Handling ======
# ==================================================================
# Number of fields that each type of record should have.
# Songs: ID, title, artist, genre, playlist ID
# Playlists: ID, name, mood
# Listening: song ID, play count, rating
FILE_COLUMNS = {
    SONGS_FILE: 5,
    PLAYLISTS_FILE: 3,
    LISTENING_FILE: 3
}

# Prepare empty song and listening files if they don't exist yet.
def ensure_files():
    for file_name in (SONGS_FILE, LISTENING_FILE):
        # Append mode creates a missing file but keeps existing data.
        with open(os.path.join(BASE_DIR, file_name), "a", encoding="utf-8"):
            pass


# Used when updating a song. Pressing Enter means keep the old value.
def get_optional_input(prompt):
    while True:
        value = input(prompt).strip()

        # A pipe inside a field would be mistaken for another column.
        if DELIMITER in value:
            print(f"Input cannot contain the delimiter '{DELIMITER}'. Please try again.")
        else:
            return value
        

# Check a record and turn it into one line of text for saving.
def format_record(file_name, record):
    # Make sure the record has the right number of fields for its file.
    if file_name in FILE_COLUMNS:
        expected_columns = FILE_COLUMNS[file_name]
        if len(record) != expected_columns:
            raise ValueError(f"Incorrect number of fields in {file_name}.")

    fields = []
    for field in record:
        # join() needs strings, so convert numbers such as plays and ratings too.
        field = str(field).strip()

        # Pipes and line breaks would interfere with the text file structure.
        if not field or DELIMITER in field or "\n" in field or "\r" in field:
            raise ValueError(f"Invalid field in {file_name}.")
        fields.append(field)

    # The first field is always an ID. Song records also contain a playlist ID.
    if file_name in FILE_COLUMNS:
        ids = [fields[0]]
        if file_name == SONGS_FILE:
            ids.append(fields[4])

        for record_id in ids:
            # 0 is used to cancel a selection, so it cannot be an actual ID.
            if record_id == "0":
                raise ValueError(f"ID 0 is reserved for cancellation in {file_name}.")
            # The menu converts entered IDs to uppercase before searching.
            if record_id != record_id.upper():
                raise ValueError(f"Invalid ID {record_id} in {file_name}. Use uppercase IDs.")

    if file_name == LISTENING_FILE:
        # Values read from text files are strings. Convert them to check the range.
        try:
            plays = int(fields[1])
            rating = int(fields[2])
        except ValueError:
            raise ValueError("Invalid saved play count or rating.")

        # A saved rating of 0 means the song hasn't been rated yet.
        if plays < 0 or rating < 0 or rating > 5:
            raise ValueError("Invalid saved play count or rating.")

    # Example: ["S001", "8", "4"] becomes "S001|8|4".
    return DELIMITER.join(fields)


# Check that each ID appears only once in its own file.
def check_unique_ids(file_name, records):
    if file_name not in FILE_COLUMNS:
        return

    seen_ids = []
    for record in records:
        record_id = str(record[0]).strip()
        if record_id in seen_ids:
            raise ValueError(f"Duplicate ID {record_id} in {file_name}.")
        seen_ids.append(record_id)


# Read a text file and return a list of records (a list of lists).
def read_records(file_name):
    records = []
    file_path = os.path.join(BASE_DIR, file_name)
    try:
        with open(file_path, "r", encoding="utf-8") as file:
            for line in file:
                line = line.strip()
                if not line:
                    continue  # Ignore blank lines in the file.

                # Split one line into separate fields using the pipe character.
                record = []
                for field in line.split(DELIMITER):
                    record.append(field.strip())

                # Reuse the same validation used when saving data.
                format_record(file_name, record)
                records.append(record)
    except FileNotFoundError:
        # Playlists must be prepared first; don't silently create an empty list.
        if file_name == PLAYLISTS_FILE:
            raise ValueError("playlists.txt is missing. Please prepare playlists.txt first.")
        raise

    check_unique_ids(file_name, records)
    return records


# Add a record to the end of a file without replacing existing records.
def append_record(file_name, record):
    line = format_record(file_name, record)
    file_path = os.path.join(BASE_DIR, file_name)

    # Check the new ID against the existing ones before saving it.
    if file_name in FILE_COLUMNS:
        try:
            records = read_records(file_name)
        except FileNotFoundError:
            records = []
        records.append(record)
        check_unique_ids(file_name, records)

    # Check if the last record ends with a newline.
    try:
        with open(file_path, "r", encoding="utf-8") as file:
            existing = file.read()
    except FileNotFoundError:
        existing = ""

    with open(file_path, "a", encoding="utf-8") as file:
        # Without this check, the new record could join onto the previous one.
        if existing and not existing.endswith("\n"):
            file.write("\n")
        file.write(line + "\n")


# Prepare and validate all records before opening a file in write mode.
def records_to_text(file_name, records):
    lines = []
    for record in records:
        lines.append(format_record(file_name, record) + "\n")
    check_unique_ids(file_name, records)
    return "".join(lines)


# Save the whole updated list, for example after changing a song's rating.
def write_records(file_name, records):
    # Validate first because opening with 'w' immediately clears the old file.
    contents = records_to_text(file_name, records)
    with open(os.path.join(BASE_DIR, file_name), "w", encoding="utf-8") as file:
        file.write(contents)


# Rewrite a file that is already open in read/write mode.
def replace_contents(file, contents):
    file.seek(0)       # Move back to the beginning before writing.
    file.write(contents)
    file.truncate()    # Remove leftover text if the new contents are shorter.
    file.flush()       # Send buffered data to the file before continuing.


# Adding or deleting a song affects both songs.txt and listening.txt.
def write_linked_records(songs, listening):
    # Prepare both sets of records before making any changes to the files.
    songs_text = records_to_text(SONGS_FILE, songs)
    listening_text = records_to_text(LISTENING_FILE, listening)
    songs_path = os.path.join(BASE_DIR, SONGS_FILE)
    listening_path = os.path.join(BASE_DIR, LISTENING_FILE)

    # 'r+' opens a file for reading and writing without clearing its contents.
    # Open both files first so a permission error doesn't leave just one updated.
    with open(songs_path, "r+", encoding="utf-8", newline="") as songs_file:
        with open(listening_path, "r+", encoding="utf-8", newline="") as listening_file:
            # Keep the original contents in memory in case saving fails.
            old_songs = songs_file.read()
            old_listening = listening_file.read()
            try:
                replace_contents(songs_file, songs_text)
                replace_contents(listening_file, listening_text)
            except (OSError, KeyboardInterrupt):
                # Try to restore both files if a write fails or is interrupted.
                try:
                    replace_contents(songs_file, old_songs)
                    replace_contents(listening_file, old_listening)
                except (OSError, KeyboardInterrupt):
                    # If restoring also fails, tell the user to check the files.
                    raise OSError("Could not restore both data files. Check the saved records before continuing.")
                raise  # Report the original error to the calling function.


# List available songs so users don't have to memorise their IDs.
# Other menu options can reuse this function as well.
def display_available_songs(songs):
    print("\nAvailable songs:")
    for song in songs:
        # Index 0 = song ID, 1 = title, 2 = artist.
        print(f"{song[0]} - {song[1]} ({song[2]})")


# Used to check for an existing song or playlist ID.
def id_exists(file_name, record_id):
    records = read_records(file_name)
    for record in records:
        if record[0] == record_id:
            return True
    return False  # Only return False after checking every record.


# Ask again until the user enters non-empty text without a pipe.
def get_valid_input(prompt):
    while True:
        # strip() also treats input containing only spaces as empty.
        value = input(prompt).strip()
        if not value:
            print("Input cannot be empty. Please try again.")
        elif DELIMITER in value:
            print("Input cannot contain '|'. Please try again.")
        else:
            return value
        
# ==================================================================
# ====== Shared input helpers ======
# ==================================================================
MAX_SONG_NUMBER = 999  # Song IDs range from S001 to S999
MAX_TEXT_LENGTH = 30   # Keeps titles, artists and genres from breaking the table

# Get input within the character limit
# optional=True allows the user to press Enter without typing anything
def get_limited_input(prompt, max_length=MAX_TEXT_LENGTH, optional=False):
    while True:
        # Choose the appropriate input validation
        if optional:
            value = get_optional_input(prompt)
        else:
            value = get_valid_input(prompt)

        # Validate the character length
        if display_width(value) > max_length:
            print(f"Input is too long (maximum {max_length} characters). Please try again.")
        else:
            return value

# Use the same artist and genre rules when adding or updating a song.
def get_artist_or_genre(prompt, optional=False):
    while True:
        value = get_limited_input(prompt, optional=optional)

        # Pressing Enter during an update keeps the current value.
        if optional and value == "":
            return value

        # Allow names like Maroon 5 and genres like R&B, but reject emojis.
        if not any(char.isalpha() for char in value):
            print("Please include at least one letter.")
        elif not all(char.isalnum() or char in " &/-'.,()!" for char in value):
            print("Use letters, numbers and common punctuation only. No emojis allowed.")
        else:
            return value

# Ask the user for confirmation before performing an action
def confirm(prompt):
    while True:
        # Remove extra spaces and convert input to uppercase
        answer = input(prompt).strip().upper()

        # Return True if the user confirms
        if answer in ("Y", "YES"):
            return True

        # Return False if the user cancels
        if answer in ("N", "NO"):
            return False

        # Repeat the question if the input is invalid
        print("Invalid input. Please enter Y or N.")

# Convert user input into the standard Song ID format
# Example: "1", "s1" and "S01" all become "S001"
def normalize_song_id(raw):
    raw = raw.strip().upper()

    # Remove the S prefix if present
    if raw.startswith("S"):
        raw = raw[1:]

    # Ensure the input contains only ASCII digits and has 1 to 3 digits
    if raw.isascii() and raw.isdigit() and 1 <= len(raw) <= 3:

        # Reject zero as Song IDs start from S001
        if int(raw) > 0:

            # Format the number into three digits with leading zeros
            return f"S{int(raw):03d}"

    # Return None if the Song ID is invalid
    return None

# Find the Song ID that the user is referring to
def lookup_song_id(raw, records):
    raw = raw.strip().upper()

    # Check for an exact match in the existing records first
    for record in records:
        if record[0] == raw:
            return raw

    # Convert the input into standard Song ID format if no exact match exists
    return normalize_song_id(raw)

# Suggest a new Song ID based on the highest existing Song ID
# Example: If the highest ID is S004, suggest S005
def suggest_next_song_id(songs, listening):
    highest = 0

    # Check both song and listening records to avoid duplicate IDs
    for record in songs + listening:
        sid = record[0]

        # Check whether the ID follows the standard SXXX format
        if len(sid) == 4 and sid.startswith("S"):

            # Ensure the characters after S are valid ASCII digits
            if sid[1:].isascii() and sid[1:].isdigit():

                # Keep track of the highest Song ID number
                highest = max(highest, int(sid[1:]))

    # Suggest the next ID if the maximum limit has not been reached
    if highest < MAX_SONG_NUMBER:
        return f"S{highest + 1:03d}"

    # Return None if the highest ID has reached S999
    return None

# Find an existing playlist based on the user's input
# Example: "1", "p1" and "P01" can refer to the same playlist
def find_playlist(raw, playlists):
    raw = raw.strip().upper()

    # Search for an exact Playlist ID match first
    for playlist in playlists:
        if playlist[0].upper() == raw:
            return playlist

    # Remove the P prefix if present
    if raw.startswith("P"):
        raw = raw[1:]

    # Validate that the remaining input contains 1 to 3 ASCII digits
    if raw.isascii() and raw.isdigit() and 1 <= len(raw) <= 3:

        # Search through all existing playlists
        for playlist in playlists:
            pid = playlist[0].upper()

            # Ensure the existing Playlist ID starts with P
            # and contains only ASCII digits after P
            if pid.startswith("P") and pid[1:].isascii() and pid[1:].isdigit():

                # Compare numerical values to ignore leading zeros
                # Example: P01 and P001 both have the numerical value 1
                if int(pid[1:]) == int(raw):
                    return playlist

    # Return None if no matching playlist is found
    return None

# Standardize genre capitalization to maintain consistent records
# Example: "pop", "POP" and "Pop" should use the same genre name
def normalize_genre(raw, songs):

    # Search for an existing genre regardless of capitalization
    for song in songs:
        if song[3].lower() == raw.lower():

            # Reuse the existing genre spelling for consistency
            return song[3]

    # Capitalize the genre if it does not already exist
    return raw.title()

# Show every song ID with its title and artist, so the user can pick one.
def display_available_songs(songs):
    box("EXISTING SONGS",
        [f"{song[0]} - {song[1]} by {song[2]}" for song in songs])

# ==================================================================
# add_song.py
# ==================================================================
# ====== 1. Add new songs into playlist ======
def add_song():
    section_header("Add New Song")

    # Read existing records to check for duplicates and suggest the next ID
    playlists = read_records(PLAYLISTS_FILE)
    songs = read_records(SONGS_FILE)
    listening = read_records(LISTENING_FILE)

    # A song must belong to an existing playlist
    if not playlists:
        print("No playlists found. Please add a playlist to playlists.txt first.")
        return  # go back to the main menu instead of getting stuck

    # Suggest the next Song ID
    suggested = suggest_next_song_id(songs, listening)

    if suggested is None:
        print(f"Song limit reached {MAX_SONG_NUMBER}. Cannot add more songs.")
        return

    print("Song ID format: S001 to S999.")
    print("Press Enter to use the suggested ID.\n")

    # Collect existing IDs from both files to prevent duplicates
    existing_ids = []
    for record in songs + listening:
        existing_ids.append(record[0])

    # Ensuring Song ID is unique
    while True:
        raw = input(f"Enter song ID [{suggested}]: ").strip()

        # Use the suggested ID if the user presses Enter
        if raw == "":
            raw = suggested

        # Convert input into standard Song ID format
        song_id = normalize_song_id(raw)

        if song_id is None:
            print("Invalid Song ID. Please enter an ID from S001 to S999.")
        elif song_id in existing_ids:
            print(f"Song ID {song_id} already exists. Please enter a unique ID.")
        else:
            if song_id != raw.upper():
                print(f"Interpreted as {song_id}.")
            break

    # Getting other song details from the user
    title = get_limited_input("Enter song title: ")
    artist = get_artist_or_genre("Enter artist name: ")

    # Check for duplicate songs based on title and artist
    # Ignore capitalization when comparing song details
    for song in songs:
        if song[1].lower() == title.lower() and song[2].lower() == artist.lower():
            print(f"Warning: '{title}' by {artist} already exists as {song[0]}.")

            # Allow the user to decide whether to add the duplicate song
            if not confirm("Add it anyway? (Y/N): "):
                print("Add song cancelled.")
                return
            break

    # Standardise genre capitalisation after checking the input
    genre = normalize_genre(get_artist_or_genre("Enter genre: "), songs)

    # Show available Playlists from playlists.txt in a box
    display_available_playlists(playlists)

    # Ensuring Playlist ID already exist
    while True:
        playlist_id = get_valid_input("Enter playlist ID (0 to cancel): ").strip().upper()

        if playlist_id == "0":
            print("Add song cancelled.")
            return

        if id_exists(PLAYLISTS_FILE, playlist_id):
            break

        # Show available Playlists from playlists.txt in a box
        print("Playlist ID not found.")
        display_available_playlists(playlists)

    # Initialise play count and rating for the new song
    play_count = 0
    rating = 0

    # Add new song into song file and listening file
    append_record(SONGS_FILE, [song_id, title, artist, genre, playlist_id])
    append_record(LISTENING_FILE, [song_id, play_count, rating])

    # Show confirmation card
    print()
    info_card("SONG ADDED", {
        "Song ID": song_id,
        "Title": title,
        "Artist": artist,
        "Genre": genre,
        "Playlist": playlist_id,
        "Play count": play_count,
        "Rating": rating,
    })

# ==================================================================
# update.py
# ==================================================================
# ====== 2. Update/ Edit song ======
def update_song():
    section_header("Update Song")

    songs = read_records(SONGS_FILE)
    playlists = read_records(PLAYLISTS_FILE)

    # If no songs exist
    if not songs:
        print("No songs found. Please add a song first.")
        return

    # Show existing songs for the user to choose from
    display_available_songs(songs)

    # Collect all existing Song IDs
    existing_ids = []
    for song in songs:
        existing_ids.append(song[0])

    # Repeat until the user enters a valid and existing Song ID
    while True:
        raw = get_valid_input("Song ID to update (0 to cancel): ")

        # Allow the user to return to the main menu
        if raw == "0":
            print("Update cancelled.")
            return

        # Convert input into standard Song ID format
        song_id = lookup_song_id(raw, songs)

        # Validate the Song ID format and existence
        if song_id is None:
            print("Invalid Song ID format. Please try again.")
        elif song_id not in existing_ids:
            print("Song ID not found. Please try again.")
        else:
            break

    # Search for song
    for song in songs:
        if song_id == song[0]:
            print()
            info_card("CURRENT SONG", {
                "Title": song[1],
                "Artist": song[2],
                "Genre": song[3],
                "Playlist": song[4],
            })
            print()

            # Keep a copy of the original song to check if any details changed
            original_song = song.copy()

            # New title
            new_title = get_limited_input("New title (Enter to keep): ", optional=True)
            if new_title != "":
                song[1] = new_title

            # New artist
            new_artist = get_artist_or_genre("New artist (Enter to keep): ", optional=True)
            if new_artist != "":
                song[2] = new_artist

            # New genre
            new_genre = get_artist_or_genre("New genre (Enter to keep): ", optional=True)
            if new_genre != "":
                song[3] = new_genre

            # New playlist ID
            display_available_playlists(playlists)
            while True:
                new_playlist = get_optional_input("New playlist ID (Enter to keep): ").upper()
                if new_playlist == "":
                    break
                if id_exists(PLAYLISTS_FILE, new_playlist):
                    song[4] = new_playlist
                    break
                
                # Show available Playlists from playlists.txt in a box
                print("Playlist ID not found. Please try again.")
                display_available_playlists(playlists)

            if song == original_song:
                print("No changes made.")
                return

            # Save changes into songs.txt
            write_records(SONGS_FILE, songs)
            print()
            info_card("SONG UPDATED", {
                "Song ID": song[0],
                "Title": song[1],
                "Artist": song[2],
                "Genre": song[3],
                "Playlist": song[4],
            })
            return

    # If no matching song id
    print("Song ID not found.")

# ==================================================================
# delete_song.py
# ==================================================================
# ====== 3. Delete song function ======
def delete_song():
    section_header("Delete Song")
    songs = read_records(SONGS_FILE)
    if not songs:
        print("No songs found. Nothing to delete. Please add a song first.")
        return

    # Show existing songs for the user to choose from
    display_available_songs(songs)

    # Collect all existing Song IDs
    existing_ids = []
    for song in songs:
        existing_ids.append(song[0])

    # Repeat until the user enters a valid and existing Song ID
    while True:
        raw = get_valid_input("Song ID to delete (0 to cancel): ")

        # Allow the user to return to the main menu
        if raw == "0":
            print("Deletion cancelled.")
            return

        # Convert input into standard Song ID format
        song_id = lookup_song_id(raw, songs)

        # Validate the Song ID format and existence
        if song_id is None:
            print("Invalid Song ID format. Please try again.")
        elif song_id not in existing_ids:
            print("Song ID not found. Please try again.")
        else:
            break

    # Search for songs
    for song in songs:
        if song_id == song[0]:
            print()
            info_card("SONG FOUND", {
                "Title": song[1],
                "Artist": song[2],
                "Playlist": song[4],
            })
            print()

            while True:
                confirm = input("Confirm deletion (Y/N): ").strip().upper()
                if confirm == "Y":

                    # Read listening records before making any changes.
                    listening = read_records(LISTENING_FILE)

                    # Remove the entire song record
                    songs.remove(song)

                    # Remove from listening record
                    listening = [
                        record for record in listening
                        if record[0] != song_id
                    ]

                    # Save changes
                    write_records(SONGS_FILE, songs)
                    write_records(LISTENING_FILE, listening)

                    print("Song deleted successfully. \nRelated listening record removed.")
                    return

                elif confirm == "N":
                    print("Deletion cancelled.")
                    return

                else:
                    print("Invalid input. Please enter Y or N.")

    print("Song ID not found.")

# ==================================================================
# log_listening_activity.py
# ==================================================================
# ====== 4. Logs User's Listening Activity ======
# Uses the constants and functions from the shared file handling section.

# Ask for a whole number within the given range.
def get_integer(prompt, minimum, maximum=None):
    while True:
        try:
            # int() rejects text, blank input and decimal numbers.
            value = int(input(prompt))
            if value < minimum:
                print(f"Minimum value is {minimum}.")
            # maximum is optional because play counts have no set upper limit.
            elif maximum is not None and value > maximum:
                print(f"Maximum value is {maximum}.")
            else:
                return value  # Valid input ends the loop.
        except ValueError:
            print("Invalid input. Please enter a whole number.")


# Option 4: record additional plays and update a song's rating.
def log_listening_activity():
    print("\n==== LOG LISTENING ACTIVITY ====")
    try:
        # read_records() also checks the file format, IDs and saved ratings/counts.
        songs = read_records(SONGS_FILE)
        listening = read_records(LISTENING_FILE)

        if not songs:
            print("No songs available. Please add a song first.")
            return

        # Show the IDs before asking so the user can choose a song easily.
        display_available_songs(songs)
        selected_song = None

        # Ask again if the ID is unknown. Only 0 cancels the selection.
        while selected_song is None:
            song_id = get_valid_input("Enter song ID (0 to cancel): ").upper()
            if song_id == "0":
                print("Listening activity cancelled.")
                return

            for song in songs:
                if song[0] == song_id:
                    selected_song = song
                    break

            if selected_song is None:
                print("Song ID not found. Please enter a valid Song ID.")

        # Use the same ID to find the corresponding listening record.
        listening_record = None
        for record in listening:
            if record[0] == song_id:
                listening_record = record
                break

        if listening_record is None:
            print("Listening record not found.")
            return

        # A listening record contains [Song ID, Play Count, Rating].
        # Values from a text file are strings, so convert them before calculating.
        current_plays = int(listening_record[1])
        current_rating = int(listening_record[2])

        print(f"Song: {selected_song[1]}")
        print(f"Artist: {selected_song[2]}")
        print(f"Current play count: {current_plays}")
        if current_rating == 0:
            print("Current rating: Unrated")
        else:
            print(f"Current rating: {current_rating}/5")

        # At least one new play is required, and the new rating must be 1 to 5.
        # Ask for both valid inputs before changing or saving any records.
        additional_plays = get_integer("Enter additional plays: ", 1)
        new_rating = get_integer("Enter new rating (1-5): ", 1, 5)

        # Plays accumulate, but the new rating replaces the previous one.
        total_plays = current_plays + additional_plays
        # listening_record is part of the listening list, so this updates that row.
        listening_record[1] = str(total_plays)
        listening_record[2] = str(new_rating)

        # Save the full listening list, keeping the other songs' records unchanged.
        write_records(LISTENING_FILE, listening)

        print("Listening activity recorded successfully!")
        print(f"Updated play count: {total_plays}")
        print(f"Updated rating: {new_rating}/5")

    # Handle invalid stored data, file errors and interrupted input separately.
    except ValueError as error:
        print(f"Invalid saved data: {error}")
    except OSError as error:
        print(f"Unable to read or write data: {error}")
    except (KeyboardInterrupt, EOFError):
        print("\nListening activity cancelled.")

# ==================================================================
# display_playlist.py
# ==================================================================
# ====== 5. Display available playlists (Function 1) ======
def display_available_playlists(playlists):
    # [0]=playlist ID, [1]=playlist name, [2]=mood
    # Each line looks like: P001 - Chill Vibes (Relaxed)
    box("AVAILABLE PLAYLISTS",
        [f"{playlist[0]} - {playlist[1]} ({playlist[2]})" for playlist in playlists])

# Function 2: Display Songs in a table
def song_table(playlist_songs, listening_data):

    # Set the width of the table
    id_width = max(7, max(len(song[0]) for song in playlist_songs))
    title_width = max(25, max(len(song[1]) for song in playlist_songs))
    artist_width = max(20, max(len(song[2]) for song in playlist_songs))
    genre_width = max(12, max(len(song[3]) for song in playlist_songs))

    header = (f"{pad('SONG ID', id_width)} {pad('TITLE', title_width)} {pad('ARTIST', artist_width)} {pad('GENRE', genre_width)}" # Arrange the text to left-align
              f"{'PLAYS':>10} {'RATING':>10}") # Arrange the Plays & Rating text to right-align

    # Print the top border, column headers, and divider
    print()
    print("═" * len(header)) # top border
    print(header)            # column headers
    print("─" * len(header)) # divider under the headers

    # Retrieve play count and rating for each Song ID
    for song in playlist_songs:
        play_count, rating = listening_data.get(song[0],["N/A", "N/A"]) # Default to N/A if the song has no recorded in listening history

        # Print song ID, title, artist, genre, play count and rating
        print(f"{pad(song[0], id_width)} {pad(song[1], title_width)} {pad(song[2], artist_width)} {pad(song[3], genre_width)}"
            f"{play_count:>10} {rating:>10}")

    print("═" * len(header)) # bottom border

    # Display the total count of songs in the playlist
    print(f"Total songs: {len(playlist_songs)}")

# Function 3: Display playlist 
def display_playlist():
    section_header("Display Playlist")
    try:
        # Read the lastest data from files
        playlists = read_records(PLAYLISTS_FILE)
        songs = read_records(SONGS_FILE)
        listening = read_records(LISTENING_FILE)

        # Return to the main menu if no playlists found/available
        if not playlists:
            print("No playlists found.")
            return
        
        # Validate the number of fields 
        # To prevent index errors when accessing data ( Playlist have 3 fields, songs have 5 fields and listening record have 3 fields )
        for playlist in playlists:
            if len(playlist) != 3:
                raise ValueError("Invalid playlist record.")
        for song in songs:
            if len(song) != 5:
                raise ValueError("Invalid song record.")
        for record in listening:
            if len(record) != 3:
                raise ValueError("Invalid listening record.")

        # Show playlists in ID order without changing playlists.txt
        playlists.sort(key=lambda playlist: playlist[0])
        display_available_playlists(playlists)
        print(f"Songs are sorted by ID. For title order, add T after the ID (e.g. {playlists[0][0]} T).")

        # Repeat until the user enters a valid Playlist ID
        while True:
            playlist_id = get_valid_input("Enter playlist ID (0 to cancel): ").strip().upper()

            if playlist_id == "0": # User can enter 0 to cancel or return to the main menu
                print("Display playlist cancelled.")
                return

            # The optional T displays songs alphabetically by title.
            sort_by_title = playlist_id.endswith(" T")
            if sort_by_title:
                playlist_id = playlist_id[:-2].strip()

            selected_playlist = None

            # Search for a record whose playlist ID matches the input
            for playlist in playlists:
                if playlist[0] == playlist_id:
                    selected_playlist = playlist
                    break # break is to end the loop

            # Matching playlist ends the input validation loop
            if selected_playlist is not None:
                break

            # If invalid IDs, system will prompt the user to try again
            print("Playlist ID not found. Please try again!")

        # Filter the songs by the playlist ID ( index 4 )
        # Only matching song records will be added to the new list
        playlist_songs = []
        for song in songs:
            if song[4] == playlist_id:
                playlist_songs.append(song)

        # Display the playlist name and mood for the selected playlist
        print()
        info_card("PLAYLIST", {"Name": selected_playlist[1], "Mood": selected_playlist[2]})

        # Check if the playlist has no songs (empty/sequence)
        if not playlist_songs:
            print("No songs found in this playlist.")
            return

        # Sort whole song records so each ID stays with the correct song
        if sort_by_title:
            playlist_songs.sort(key=lambda song: song[1].lower())
        else:
            playlist_songs.sort(key=lambda song: song[0])

        # Map each song ID to its play count and rating
        # This will links the songs.txt with listening.txt using the common Song ID
        listening_data = {}
        for record in listening:
            song_id = record[0]

            # Convert the saved strings into integers
            play_count = int(record[1])
            rating = int(record[2])

            # To ensure play count is non-negative value and rating falls within 0-5
            if play_count < 0 or rating < 0 or rating > 5:
                raise ValueError("Invalid saved play count or rating.")

            # Prevent duplicate Song IDs (Reject the files containing multiple listening entries for the same song)
            if song_id in listening_data:
                raise ValueError("Duplicate listening record found.")

            # Store the valid listening info using Song ID
            listening_data[song_id] = [play_count, rating]

        # Render the formatted song table for the selected playlist
        song_table(playlist_songs, listening_data)

    # Catch invalid saved data
    except ValueError as error:
        print(f"Invalid saved data: {error}")
    # Catch file access errors
    except OSError as error:
        print(f"Unable to read data: {error}")
    # Handle user cancellation via keyboard shortcuts (Ctrl+C)
    except (KeyboardInterrupt, EOFError):
        print(f"\nDisplay playlist cancelled.")

# ==================================================================
# summary.py
# ==================================================================
# ====== 6. Summary and 7. Exporting ======
SUMMARY_FILE = "summary.txt"

# Turn text into integer
def to_int(value):
    return int(value.strip())

# Read the files and skipping any incomplete lines and count plays per song
def load_data():
    songs = [r for r in read_records(SONGS_FILE) if len(r) >= 5]
    playlists = [r for r in read_records(PLAYLISTS_FILE) if len(r) >= 3]
    listening = [r for r in read_records(LISTENING_FILE) if len(r) >= 3]

    play_counts = {}  # song ID to number of plays
    for record in listening:
        play_counts[record[0]] = to_int(record[1])

    return songs, playlists, play_counts

# Format summary tables for both the screen and summary.txt.
def summary_table(headers, rows):
    # Use the same spacing for playlists and songs. Genres need only two columns.
    if len(headers) == 4:
        widths = [4, 22, 17, 7]
    else:
        widths = [47, 7]

    # Widen columns for longer names or larger totals.
    for row in rows:
        for i, value in enumerate(row):
            widths[i] = max(widths[i], display_width(value))

    lines = []
    for row in [headers] + rows:
        fields = []
        for i, value in enumerate(row):
            # The last column contains song counts or play counts.
            if i == len(headers) - 1:
                fields.append(pad(value, widths[i], "right"))
            else:
                fields.append(pad(value, widths[i]))
        lines.append("  ".join(fields))

    lines.insert(1, "-" * display_width(lines[0]))
    return lines

# Build the report as a list of text lines 
def build_summary():
    songs, playlists, play_counts = load_data()

    # No songs = nothing to report
    if not songs:
        return None

    lines = ["==== LISTENING SUMMARY ====", ""]

    # Songs per playlist
    lines.append("Total Songs per Playlist")
    playlist_rows = []

    # Count how many songs belong to each playlist
    songs_per_playlist = {}
    for song in songs:
        playlist_id = song[4]
        songs_per_playlist[playlist_id] = songs_per_playlist.get(playlist_id, 0) + 1

    # One line per playlist (a playlist with no songs shows 0)
    known_ids = []
    for playlist in playlists:
        playlist_id, name, mood = playlist[0], playlist[1], playlist[2]
        known_ids.append(playlist_id)
        count = songs_per_playlist.get(playlist_id, 0)
        playlist_rows.append([playlist_id, name, mood, str(count)])

    # Songs pointing to a playlist that does not exist are still shown
    for playlist_id, count in songs_per_playlist.items():
        if playlist_id not in known_ids:
            playlist_rows.append([playlist_id, "(Unknown playlist)", "-", str(count)])

    lines.extend(summary_table(["ID", "Playlist", "Mood", "Songs"], playlist_rows))
    lines.append("")

    # Most-played song
    lines.append("Most-Played Song")
    highest_plays = max(play_counts.get(song[0], 0) for song in songs)

    if highest_plays == 0:
        lines.append("No plays have been logged yet.")
    else:
        # Songs can tie for first place, so we collect all of them
        top_songs = [s for s in songs if play_counts.get(s[0], 0) == highest_plays]
        if len(top_songs) > 1:
            lines[-1] = f"Most-Played Songs (tie between {len(top_songs)} songs)"
        song_rows = []
        for song in top_songs:
            song_rows.append([song[0], song[1], song[2], str(highest_plays)])
        lines.extend(summary_table(["ID", "Title", "Artist", "Plays"], song_rows))
    lines.append("")

    # Genre with the most plays
    lines.append("Genre with Most Plays")

    # Add up the plays of all songs in each genre ("pop" and "Pop" count as one)
    genre_plays = {}   # genre to total plays
    genre_names = {}   # remembers the original spelling
    for song in songs:
        key = song[3].strip().lower()
        genre_names.setdefault(key, song[3].strip())
        genre_plays[key] = genre_plays.get(key, 0) + play_counts.get(song[0], 0)

    highest_genre_plays = max(genre_plays.values())

    if highest_genre_plays == 0:
        lines.append("No plays have been logged yet.")
    else:
        # Genres can tie too
        top_genres = [genre_names[g] for g, p in genre_plays.items()
                      if p == highest_genre_plays]
        if len(top_genres) > 1:
            lines.append(f"Tie: {', '.join(top_genres)} - {highest_genre_plays} plays each")
        else:
            lines.append(f"{top_genres[0]} - {highest_genre_plays} plays")

        # Full ranking from most played first
        lines.append("")
        lines.append("Total Plays by Genre")
        genre_rows = []
        for key in sorted(genre_plays, key=lambda g: genre_plays[g], reverse=True):
            genre_rows.append([genre_names[key], str(genre_plays[key])])
        lines.extend(summary_table(["Genre", "Plays"], genre_rows))
    return lines

# Show the report on screen (option 6)
def generate_listening_summary():
    print()
    lines = build_summary()

    if lines is None:
        print("No songs found. Add some songs first before generating a summary.")
        return

    box("LISTENING SUMMARY", lines[2:])  

# Save the report to summary.txt (option 7)
def export_summary():
    section_header("Export Summary")
    lines = build_summary()

    if lines is None:
        print("No songs found. Nothing to export.")
        return

    with open(os.path.join(BASE_DIR, SUMMARY_FILE), "w", encoding="utf-8") as file:
        for line in lines:
            file.write(line + "\n")

    print(f"Summary exported successfully to {SUMMARY_FILE}")

# ==================================================================
# main.py
# ==================================================================
# ====== Show the main menu to the user ======
def show_menu():
    section_header("Music Playlist Manager")
    box("MAIN MENU", [
        "[1] Add new song",
        "[2] Update song details",
        "[3] Delete a song",
        "[4] Log listening activity",
        "[5] Display playlist",
        "[6] Generate listening summary",
        "[7] Export summary to file",
        "[8] Exit",
    ], width=WIDTH)

# Ensure that the necessary data files exist before starting the main program loop
# Handles menu input errors
try:
    ensure_files() 
except OSError as error: # OSError is raised for file access issues 
    print(f"Unable to initialise data files: {error}")
    raise SystemExit(1) # Exit the program with a non-zero status code to indicate an error

# Main program loop
while True:
    show_menu()

    # Get user choice and handle invalid input
    try:
        choice = int(input("Enter your choice (1-8): "))
    except ValueError:
        print("Invalid input. Please enter a number between 1 and 8.")
        continue
    except (KeyboardInterrupt, EOFError):  # Handle user cancellation via keyboard shortcuts (Ctrl+C)
        print("\nProgram interrupted. Exiting.")
        break

    # Call the appropriate function based on user choice
    try:
        if choice == 1:
            add_song()
        elif choice == 2:
            update_song()
        elif choice == 3:
            delete_song()
        elif choice == 4:
            log_listening_activity()
        elif choice == 5:
            display_playlist()
        elif choice == 6:
            generate_listening_summary()
        elif choice == 7:
            export_summary()
        elif choice == 8:
            print("Thank you for using Music Playlist Manager! Goodbye :)")
            break
        else:
            print("Invalid choice. Please enter a number between 1 and 8.")
            continue  # Return to the menu without pausing for invalid choices

        pause()  # let the user read the result before the menu returns
    # Handles function execution errors, file access issues, and user interruptions    
    except ValueError as error:
        print(f"Invalid saved data: {error}")
    except OSError as error:
        print(f"Unable to read or write data: {error}")
    except (KeyboardInterrupt, EOFError):
        print("\nOperation cancelled.")