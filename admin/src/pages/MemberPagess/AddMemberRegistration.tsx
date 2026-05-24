import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Button,
  MenuItem,
  TextField,
  Select,
  InputLabel,
  FormControl,
  FormHelperText,
  Grid,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import React, { useEffect, useState } from 'react';
import { Formik, Form } from 'formik';
import { Apiservice } from '../../service/apiservice';
import apiEndPoints from '../../constant/apiendpoints';
import localStorageKeys from '../../constant/localStorageKeys';
import toast from 'react-hot-toast';

interface ModalProps {
  getFunction: () => void;
  setOpenAddModal: (open: boolean) => void;
  openModal: boolean;
}

interface AddMemberValues {
  fullName: string;
  phone: string;
  age: number | '';
  gender: string;
  address: string;
  planId: string;
  paidFees: number | '';
  weight: number | '';
  goal: string;
}

const planOptions = [
  { key: 'monthly', label: 'Monthly', value: 'monthly' },
  { key: 'quarterly', label: 'Quarterly', value: 'quarterly' },
  { key: 'yearly', label: 'Yearly', value: 'yearly' },
];

const initialValues: AddMemberValues = {
  fullName: '',
  phone: '',
  age: '',
  gender: '',
  address: '',
  planId: '',
  paidFees: '',
  weight: '',
  goal: '',
};

const validate = (values: AddMemberValues) => {
  const errors: Record<string, string> = {};
  if (!values.fullName) errors.fullName = 'Required';
  if (!values.phone) {
    errors.phone = 'Required';
  } else if (!/^\d{10}$/.test(values.phone)) {
    errors.phone = 'Phone must be 10 digits';
  }
  if (!values.age) errors.age = 'Required';
  if (!values.gender) errors.gender = 'Required';
  if (!values.address) errors.address = 'Required';
  if (!values.planId) errors.planId = 'Required';
  if (!values.paidFees) errors.paidFees = 'Required';
  if (!values.weight) errors.weight = 'Required';
  if (!values.goal) errors.goal = 'Required';
  return errors;
};

const AddMembersModal: React.FC<ModalProps> = ({
  openModal,
  setOpenAddModal,
  getFunction,
}) => {
  const token = localStorage.getItem(localStorageKeys.token);
  const [plans , setPlans ] = useState([]);

  console.log("plansplansplansplans" , plans);
  

  const getPlans = async () => {
    try {
        if (!token) {
            throw new Error("Token is missing.")
        }


        let url = `${apiEndPoints.plan.get}`

       

        const res = await Apiservice.getAuth(url, token);

        console.log("resresresresresresresresres" , res);
        
        if (res && res.data.status == 200) {
            const newarr = res?.data?.data;
            console.log("newarrnewarrnewarrnewarr" , newarr);
            
            setPlans(newarr)
            setTotalPages(res.data.data.pagination?.totalChildrenCount);
        }
        else{
            setPatient([])
        }
    } catch (error) {
        console.log(error)
    }
}



useEffect(() => {
  getPlans();
}, [])

  const handleSubmit = async (values: AddMemberValues, { resetForm }: any) => {
    try {
      if (!token) {
        throw new Error('Token is missing.');
      }
      const payload = {
        fullName: values.fullName,
        phone: values.phone,
        age: Number(values.age),
        gender: values.gender,
        address: values.address,
        planId: values.planId,
        paidFees: Number(values.paidFees),
        weight: Number(values.weight),
        goal: values.goal,
      };

      console.log("payloadpayloadpayloadpayloadpayloadpayload" , payload);
      
      const res = await Apiservice.postAuth(apiEndPoints.member.create, payload, token);

      if (res?.status === 201 || res?.data?.status === 200) {
        toast.success(res.data?.message || "Member added successfully");
        resetForm();
        setOpenAddModal(false);
        getFunction();
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <Dialog open={openModal} fullWidth maxWidth="sm">
      <DialogTitle>
        Add Member
        <IconButton
          onClick={() => {
            setOpenAddModal(false);
          }}
          aria-label="close"
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, values, setFieldValue, touched, errors }) => (
            <Form>
              <Grid container spacing={2} sx={{ py: 2 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Full Name"
                    name="fullName"
                    value={values.fullName}
                    onChange={e => setFieldValue('fullName', e.target.value)}
                    error={touched.fullName && Boolean(errors.fullName)}
                    helperText={touched.fullName && errors.fullName ? errors.fullName : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Phone"
                    name="phone"
                    value={values.phone}
                    onChange={e => setFieldValue('phone', e.target.value)}
                    error={touched.phone && Boolean(errors.phone)}
                    helperText={touched.phone && errors.phone ? errors.phone : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Age"
                    name="age"
                    type="number"
                    value={values.age}
                    onChange={e => setFieldValue('age', e.target.value)}
                    error={touched.age && Boolean(errors.age)}
                    helperText={touched.age && errors.age ? errors.age : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl
                    fullWidth
                    margin="dense"
                    error={touched.gender && Boolean(errors.gender)}
                  >
                    <InputLabel id="gender-label">Gender</InputLabel>
                    <Select
                      labelId="gender-label"
                      id="gender"
                      name="gender"
                      value={values.gender}
                      label="Gender"
                      onChange={e => setFieldValue('gender', e.target.value)}
                    >
                      <MenuItem value="">
                        <em>Select gender</em>
                      </MenuItem>
                      <MenuItem value="male">Male</MenuItem>
                      <MenuItem value="female">Female</MenuItem>
                    </Select>
                    <FormHelperText>
                      {touched.gender && errors.gender ? errors.gender : ''}
                    </FormHelperText>
                  </FormControl>
                </Grid>
             
                <Grid item xs={12} sm={6}>
                  <FormControl
                    fullWidth
                    margin="dense"
                    error={touched.planId && Boolean(errors.planId)}
                  >
                    <InputLabel id="plan-label">Plan</InputLabel>
                    <Select
                      labelId="plan-label"
                      id="planId"
                      name="planId"
                      value={values.planId}
                      label="Plan"
                      onChange={e => setFieldValue('planId', e.target.value)}
                    >
                      <MenuItem value="">
                        <em>Select plan</em>
                      </MenuItem>
                      {Array.isArray(plans) && plans.length > 0 && plans.map(plan => (
                        <MenuItem key={plan._id} value={plan._id}>
                          {plan.planName} - {plan.duration} {plan.duration > 1 ? "months" : "month"} - ₹{plan.price}
                        </MenuItem>
                      ))}
                    </Select>
                    <FormHelperText>
                      {touched.planId && errors.planId ? errors.planId : ''}
                    </FormHelperText>
                  </FormControl>
                </Grid>
           
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Paid Fees"
                    name="paidFees"
                    type="number"
                    value={values.paidFees}
                    onChange={e => setFieldValue('paidFees', e.target.value)}
                    error={touched.paidFees && Boolean(errors.paidFees)}
                    helperText={touched.paidFees && errors.paidFees ? errors.paidFees : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Weight"
                    name="weight"
                    type="number"
                    value={values.weight}
                    onChange={e => setFieldValue('weight', e.target.value)}
                    error={touched.weight && Boolean(errors.weight)}
                    helperText={touched.weight && errors.weight ? errors.weight : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Address"
                    name="address"
                    value={values.address}
                    onChange={e => setFieldValue('address', e.target.value)}
                    multiline
                    minRows={2}
                    error={touched.address && Boolean(errors.address)}
                    helperText={touched.address && errors.address ? errors.address : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Goal"
                    name="goal"
                    value={values.goal}
                    onChange={e => setFieldValue('goal', e.target.value)}
                    multiline
                    minRows={2}
                    error={touched.goal && Boolean(errors.goal)}
                    helperText={touched.goal && errors.goal ? errors.goal : ''}
                    fullWidth
                    margin="dense"
                  />
                </Grid>
                <Grid item xs={12}>
                  <DialogActions>
                    <Button
                      onClick={() => setOpenAddModal(false)}
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={isSubmitting}
                    >
                      Add Member
                    </Button>
                  </DialogActions>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default AddMembersModal;
