export const conversation = {
  type: 'panel',
  elements: [
    {
      type: 'matrixdynamic',
      minRowCount: 1,
      rowCount: 2, // updated to 2 rows
      name: 'vo_cono',
      valueName: 'vo_cono',
      detailForm: 'array_employee_info',
      isRequired: true,
      title: 'Conservation details',
      addRowText: 'Add new line', // updated to "Add Question"
      columns: [
        {
          name: 'question',
          isRequired: true,
          title: 'Visa officer', 
          cellType: 'text',
          textAlign: 'left', // added textAlign property to align text left
        },
        {
          name: 'answer',
          isRequired: true,
          title: 'My answer',
          cellType: 'text',
          textAlign: 'left', // added textAlign property to align text left
        }
      ],
    },
  ],
};
