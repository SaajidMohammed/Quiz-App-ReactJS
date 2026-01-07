const CategorySelect = ({ categories, onSelect }) => {
  return (
    <div className="quiz-box">
      <h2>Select Quiz Category</h2>

      {categories.map((cat, index) => (
        <button
          key={index}
          className="option"
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategorySelect;
