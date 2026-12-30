# pagegrep

pagegrep is a malicious Chrome extension that scans the contents of every page a user visits and sends it to a specified IP/logging system.

## Installation

Clone the Repository:
```
git clone https://github.com/your-username/pagegrep.git
cd pagegrep
```
## Set Up the Logging Server:

Ensure Python is installed.

Run the logging server by executing:

```python log_server.py```

## Usage

Load the Extension:

Open Chrome and go to ```chrome://extensions/```.

Enable "Developer mode".

Click the "Load unpacked" button and select the pagegrep directory.

Navigate to a Web Page:

Go to any webpage to see if the content is sent to your logging server.

Check the Logs:

Open a new tab and navigate to ```http://127.0.0.1:5000/logs``` to see the logged content.

## Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
