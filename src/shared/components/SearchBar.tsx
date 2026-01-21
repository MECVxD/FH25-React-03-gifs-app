interface Props {
  placeholder?: string;
  buttonText: string;
}

export const SearchBar = ({ placeholder = "Buscar", buttonText }: Props) => {
  return (
    <div className="search-container">
      <input type="text" placeholder={placeholder} />
      <button>{buttonText}</button>
    </div>
  );
};
