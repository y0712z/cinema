import json
import os

#Task_tracker to make json file store in a folder
FILE_NAME = "Task_tracker/tasks.json"

#Load tasks from file if it exists & make sure the previous task is saved/load when reopen
#Opens the json file and loads the tasks into a python list of dictionary
def load_task():
    if os.path.exists(FILE_NAME):
        with open(FILE_NAME, "r") as file:
            return json.load(file)
    return []
        
#Save task to json file (automatically create if does not exists)
#Converts python to json (json.dump)
def save_task(task_list):
    #Ensure folder exists if not then it will create one
    os.makedirs(os.path.dirname(FILE_NAME), exist_ok=True)

    with open(FILE_NAME, "w") as file:
        json.dump(task_list, file, indent=4)

#Add a task
def add_task(task_list):
    title = input("Enter task: ")
    description = input("Description: ")
    due_date = input("Due date: ")
    status = "Incomplete ❌" #default

    #everytime a task is made a dic is made
    task = {
        "title": title,
        "description": description,
        "due_date": due_date,
        "status": status
    }

    #when a new dic is made it is append(added into) to task.list 
    task_list.append(task)
    print("Task added successfully! ✅")
    save_task(task_list)

#View task
def view_task(task_list):
    if not task_list:
        print("No tasks found.")
        return 
    for i, task in enumerate(task_list, start=1):
        print(f"\nTask {i}")
        print(f"Title: {task['title']}")
        print(f"Description: {task['description']}")
        print(f"Due date: {task['due_date']}")
        print(f"Status: {task['status']}")

#Updating/Edit task
def update_task(task_list):
    view_task(task_list)
    if not task_list:
        return 
    
    try:
        task_num = int(input("\nEnter task number to update: ")) -1
        if 0 <= task_num < len(task_list):
            task = task_list[task_num]
            task["title"] = input(f"New title [{task['title']}]: ") or task["title"]
            task["description"] = input(f"New description [{task['description']}]: ") or task["description"]
            task["due_date"] = input(f"New due date [{task['due_date']}]: ") or task["due_date"]
            task["status"] = input(f"New status (Complete/Incomplete) [{task['status']}]: ") or task["status"]
            save_task(task_list)
            print("Task updated sucessfully! ✅")
        else:
            print("Invalid task number. Please enter a valid task number. ❌")
            
    except ValueError:
        print("Invalid value. Please enter a valid number. ❌")

#Delete task
def delete_task(task_list):
    view_task(task_list)
    if not task_list:
        return
    try:
        task_num = int(input("Which task to delete?: ")) -1
        if 0 <= task_num < len(task_list):
            deleted_task = task_list.pop(task_num)
            save_task(task_list)
            print(f"Task '{deleted_task['title']}' has successfully been deleted! 🗑️")
        else:
            print("Invalid task number. Please enter a valid number. ❌")

    except ValueError:
        print("Invalid task number. Please enter a valid number. ❌")

#Mark as complete task
def mark_task(task_list):
    view_task(task_list)
    if not task_list:
        return
    try:
        task_num = int(input("Which task to mark as complete?: ")) -1
        if 0 <= task_num < len(task_list):
            task_list[task_num]["status"] = "Complete ✅"
            save_task(task_list)
            print(f"Task '{task_list[task_num]['title']}' marked as complete! ✅")
        else:
            print("Invalid task number. Please enter a valid number. ❌")

    except ValueError:
        print("Invalid task number. Please enter a valid number. ❌")


#Main menu
def main_menu():
    task_list = load_task()
    while True:
        print("\n== Task Manager Menu ==")
        print("1. Add task")
        print("2. View task")
        print("3. Update/Edit task")
        print("4. Delete task")
        print("5. Mark task as complete")
        print("6. Exit")

        try:
            menu_opt = int(input("Choose (1/2/3/4/5/6): "))
        except ValueError:
            print("Invalid value. Please enter a number.")
            continue

        if menu_opt == 1:
            add_task(task_list)
        elif menu_opt == 2:
            view_task(task_list)
        elif menu_opt == 3:
            update_task(task_list)
        elif menu_opt == 4:
            delete_task(task_list)
        elif menu_opt == 5:
            mark_task(task_list)
        elif menu_opt == 6:
            print("Goodbye!")
            break
        else:
            print("Invalid value. Please try again. ❌")

#Calling main()
if __name__ == "__main__":
    main_menu()