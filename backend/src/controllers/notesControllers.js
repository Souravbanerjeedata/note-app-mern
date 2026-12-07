export const getALlNotes = (req, res) => {
  res.status(200).send("You just fetched all notes.");
};

export const createNotes = (req, res) => {
  res.status(201).json({ message: "Note was created successfully!" });
};

export const updateNotes = (req, res) => {
  res.status(200).json({ message: "Note was updated successfully!" });
};

export const deleteNotes = (req, res) => {
  res.status(200).json({ message: "Note was deleted successfully!" });
};
